import json
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import MagicMock, patch

API_ROOT = Path(__file__).resolve().parents[1]
if str(API_ROOT) not in sys.path:
    sys.path.insert(0, str(API_ROOT))

from fastapi.testclient import TestClient  # noqa: E402
from app.config import settings  # noqa: E402
from main import app  # noqa: E402


class TestSigmoidAutoAPI(unittest.TestCase):
    def setUp(self) -> None:
        self._tmp_dir = tempfile.TemporaryDirectory()
        self._orig_submissions_dir = settings.submissions_dir
        self._orig_max_resume = settings.max_resume_size_bytes
        settings.submissions_dir = Path(self._tmp_dir.name)
        self.client = TestClient(app)

    def tearDown(self) -> None:
        settings.submissions_dir = self._orig_submissions_dir
        settings.max_resume_size_bytes = self._orig_max_resume
        self._tmp_dir.cleanup()

    def test_health_check(self) -> None:
        res = self.client.get("/health")
        self.assertEqual(res.status_code, 200)
        body = res.json()
        self.assertTrue(body["success"])
        self.assertEqual(body["data"]["status"], "ok")

    def test_content_get_endpoints(self) -> None:
        endpoints = [
            "/api/v1/services",
            "/api/v1/testimonials",
            "/api/v1/team",
            "/api/v1/blog",
            "/api/v1/contact",
            "/api/v1/careers/jobs",
            "/api/v1/portfolio",
            "/api/v1/stats",
            "/api/v1/process",
            "/api/v1/about",
        ]
        for path in endpoints:
            with self.subTest(path=path):
                res = self.client.get(path)
                self.assertEqual(res.status_code, 200)
                body = res.json()
                self.assertTrue(body["success"])
                self.assertIsNotNone(body["data"])

    def test_blog_detail_and_404(self) -> None:
        list_res = self.client.get("/api/v1/blog")
        slug = list_res.json()["data"][0]["slug"]

        ok_res = self.client.get(f"/api/v1/blog/{slug}")
        self.assertEqual(ok_res.status_code, 200)
        self.assertEqual(ok_res.json()["data"]["slug"], slug)

        missing_res = self.client.get("/api/v1/blog/does-not-exist-xyz")
        self.assertEqual(missing_res.status_code, 404)
        self.assertFalse(missing_res.json()["success"])

    def test_contact_submit_persists_all_fields(self) -> None:
        payload = {
            "name": "Rahul Sharma",
            "email": "rahul@example.com",
            "company": "Acme Corp",
            "service": "AI Implementation",
            "budget": "15-50",
            "message": "Need an internal RAG assistant.",
        }
        res = self.client.post("/api/v1/contact/submit", json=payload)
        self.assertEqual(res.status_code, 201)
        self.assertTrue(res.json()["success"])

        stored_file = settings.submissions_dir / "contact_submissions.jsonl"
        self.assertTrue(stored_file.exists())
        records = [json.loads(line) for line in stored_file.read_text(encoding="utf-8").splitlines()]
        self.assertEqual(len(records), 1)
        self.assertEqual(records[0]["service"], "AI Implementation")
        self.assertEqual(records[0]["budget"], "15-50")
        self.assertIn("submitted_at", records[0])

    def test_contact_submit_rejects_blank_fields(self) -> None:
        res = self.client.post(
            "/api/v1/contact/submit",
            json={"name": "   ", "email": "rahul@example.com", "message": "Hello"},
        )
        self.assertEqual(res.status_code, 422)

    def test_careers_apply_json_and_multipart_with_resume(self) -> None:
        json_res = self.client.post(
            "/api/v1/careers/apply",
            json={
                "name": "Ananya Iyer",
                "email": "ananya@example.com",
                "role": "Frontend Developer",
                "experience": "2-4",
                "message": "Excited to build AI interfaces.",
            },
        )
        self.assertEqual(json_res.status_code, 201)
        self.assertTrue(json_res.json()["success"])

        mp_res = self.client.post(
            "/api/v1/careers/apply",
            data={
                "name": "Rohan Mehta",
                "email": "rohan@example.com",
                "role": "Backend Engineer",
                "experience": "4-6",
                "message": "Building distributed systems.",
            },
            files={"resume": ("rohan_cv.pdf", b"%PDF-1.4 sample content", "application/pdf")},
        )
        self.assertEqual(mp_res.status_code, 201)

        apps_file = settings.submissions_dir / "career_applications.jsonl"
        records = [json.loads(line) for line in apps_file.read_text(encoding="utf-8").splitlines()]
        self.assertEqual(len(records), 2)
        self.assertIsNone(records[0]["resume_path"])
        self.assertEqual(records[1]["resume_filename"], "rohan_cv.pdf")
        self.assertTrue(Path(records[1]["resume_path"]).exists())

    def test_careers_apply_rejects_invalid_or_oversized_resume(self) -> None:
        bad_ext = self.client.post(
            "/api/v1/careers/apply",
            data={
                "name": "Rohan Mehta",
                "email": "rohan@example.com",
                "role": "Backend Engineer",
                "message": "Test",
            },
            files={"resume": ("malware.exe", b"MZ", "application/octet-stream")},
        )
        self.assertEqual(bad_ext.status_code, 400)

        settings.max_resume_size_bytes = 10
        too_big = self.client.post(
            "/api/v1/careers/apply",
            data={
                "name": "Rohan Mehta",
                "email": "rohan@example.com",
                "role": "Backend Engineer",
                "message": "Test",
            },
            files={"resume": ("cv.pdf", b"0123456789abcdef", "application/pdf")},
        )
        self.assertEqual(too_big.status_code, 413)

    def test_newsletter_subscribe_and_dedupe(self) -> None:
        first = self.client.post(
            "/api/v1/newsletter/subscribe",
            json={"email": "Reader@Example.com"},
        )
        self.assertEqual(first.status_code, 201)
        self.assertFalse(first.json()["data"]["already_subscribed"])

        second = self.client.post(
            "/api/v1/newsletter/subscribe",
            json={"email": "reader@example.com"},
        )
        self.assertEqual(second.status_code, 201)
        self.assertTrue(second.json()["data"]["already_subscribed"])

        invalid = self.client.post(
            "/api/v1/newsletter/subscribe",
            json={"email": "not-an-email"},
        )
        self.assertEqual(invalid.status_code, 422)

    def test_cors_origins_parses_comma_separated_env(self) -> None:
        from app.config import Settings

        parsed = Settings(cors_origins="https://sigmoidauto.com, https://www.sigmoidauto.com")
        self.assertEqual(
            parsed.cors_origins,
            ["https://sigmoidauto.com", "https://www.sigmoidauto.com"],
        )

    def test_contact_display_email_unchanged_and_notification_email_configured(self) -> None:
        contact_res = self.client.get("/api/v1/contact")
        self.assertEqual(contact_res.status_code, 200)
        data = contact_res.json()["data"]
        self.assertEqual(data["email"], "hello@sigmoidauto.com")
        self.assertEqual(data["whatsapp"], "+918618268008")
        self.assertEqual(data["cal_url"], "https://cal.com/sigmoidauto/15min")
        self.assertEqual(settings.notification_email, "chandanm2292@gmail.com")

    def test_contact_call_booking_persists_schedule_fields(self) -> None:
        res = self.client.post(
            "/api/v1/contact/submit",
            json={
                "name": "Priya",
                "email": "priya@example.com",
                "inquiry_type": "call",
                "preferred_date": "2026-12-21",
                "preferred_time": "10:00 AM – 12:00 PM IST",
                "message": "Discuss mobile app build",
            },
        )
        self.assertEqual(res.status_code, 201)
        stored_file = settings.submissions_dir / "contact_submissions.jsonl"
        records = [json.loads(line) for line in stored_file.read_text(encoding="utf-8").splitlines()]
        self.assertEqual(records[-1]["inquiry_type"], "call")
        self.assertEqual(records[-1]["preferred_date"], "2026-12-21")

    def test_contact_submit_dispatches_smtp_notification_to_configured_email(self) -> None:
        from app.services.email_service import EmailService

        orig_user = settings.smtp_user
        orig_pass = settings.smtp_password
        orig_resend = settings.resend_api_key
        settings.smtp_user = "chandanm2292@gmail.com"
        settings.smtp_password = "app-password"
        settings.resend_api_key = ""

        mock_server = MagicMock()
        mock_smtp_cls = MagicMock()
        mock_smtp_cls.return_value.__enter__.return_value = mock_server

        try:
            with patch("app.services.email_service.smtplib.SMTP", mock_smtp_cls):
                sent = EmailService().send_notification(
                    subject="Test Query",
                    body_text="Hello",
                    reply_to="client@example.com",
                )
            self.assertTrue(sent)
            mock_server.starttls.assert_called_once()
            mock_server.login.assert_called_once_with("chandanm2292@gmail.com", "app-password")
            sent_msg = mock_server.send_message.call_args[0][0]
            self.assertEqual(sent_msg["To"], "chandanm2292@gmail.com")
            self.assertEqual(sent_msg["Reply-To"], "client@example.com")
        finally:
            settings.smtp_user = orig_user
            settings.smtp_password = orig_pass
            settings.resend_api_key = orig_resend


if __name__ == "__main__":
    unittest.main()
