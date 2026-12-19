import base64
import json
import logging
import smtplib
import urllib.error
import urllib.request
from email.message import EmailMessage
from typing import Optional, Tuple
from app.config import settings

logger = logging.getLogger(__name__)


class EmailService:
    """Dispatches backend submission notifications to settings.notification_email."""

    def send_notification(
        self,
        subject: str,
        body_text: str,
        reply_to: Optional[str] = None,
        attachment: Optional[Tuple[str, bytes]] = None,
    ) -> bool:
        recipient = settings.notification_email.strip()
        if not recipient:
            logger.warning("Email notification skipped: notification_email is empty.")
            return False

        if settings.resend_api_key:
            return self._send_via_resend(recipient, subject, body_text, reply_to, attachment)

        if settings.smtp_user and settings.smtp_password:
            return self._send_via_smtp(recipient, subject, body_text, reply_to, attachment)

        logger.warning(
            "Email notification to %s skipped: set SMTP_USER/SMTP_PASSWORD or RESEND_API_KEY.",
            recipient,
        )
        return False

    def _send_via_resend(
        self,
        recipient: str,
        subject: str,
        body_text: str,
        reply_to: Optional[str],
        attachment: Optional[Tuple[str, bytes]],
    ) -> bool:
        payload: dict = {
            "from": settings.resend_from_email,
            "to": [recipient],
            "subject": subject,
            "text": body_text,
        }
        if reply_to:
            payload["reply_to"] = reply_to
        if attachment and attachment[1]:
            filename, content = attachment
            payload["attachments"] = [
                {
                    "filename": filename,
                    "content": base64.b64encode(content).decode("ascii"),
                }
            ]

        req = urllib.request.Request(
            "https://api.resend.com/emails",
            data=json.dumps(payload).encode("utf-8"),
            headers={
                "Authorization": f"Bearer {settings.resend_api_key}",
                "Content-Type": "application/json",
                "User-Agent": "SigmoidAuto-API/1.0",
            },
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=10) as resp:
                if 200 <= resp.status < 300:
                    logger.info("Sent notification email via Resend to %s", recipient)
                    return True
                logger.error("Resend returned status %s for %s", resp.status, recipient)
                return False
        except urllib.error.HTTPError as exc:
            err_body = exc.read().decode("utf-8", errors="replace")
            logger.error("Resend HTTP %s for %s: %s", exc.code, recipient, err_body)
            return False
        except (urllib.error.URLError, OSError):
            logger.exception("Failed to send notification email via Resend to %s", recipient)
            return False

    def _send_via_smtp(
        self,
        recipient: str,
        subject: str,
        body_text: str,
        reply_to: Optional[str],
        attachment: Optional[Tuple[str, bytes]],
    ) -> bool:
        msg = EmailMessage()
        msg["From"] = settings.smtp_user
        msg["To"] = recipient
        msg["Subject"] = subject
        if reply_to:
            msg["Reply-To"] = reply_to
        msg.set_content(body_text)

        if attachment and attachment[1]:
            filename, content = attachment
            msg.add_attachment(
                content,
                maintype="application",
                subtype="octet-stream",
                filename=filename,
            )

        try:
            with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=10) as server:
                if settings.smtp_use_tls:
                    server.starttls()
                server.login(settings.smtp_user, settings.smtp_password)
                server.send_message(msg)
            logger.info("Sent notification email via SMTP to %s", recipient)
            return True
        except (smtplib.SMTPException, OSError):
            logger.exception("Failed to send notification email via SMTP to %s", recipient)
            return False
