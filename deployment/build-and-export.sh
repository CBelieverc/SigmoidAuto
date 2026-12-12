#!/bin/bash
set -e

IMAGE_NAME="sigmoid-auto:latest"
OUTPUT_FILE="sigmoid-auto.tar.gz"
CONTAINER_CLI="${CONTAINER_CLI:-}"

if [ -z "$CONTAINER_CLI" ]; then
  if command -v podman >/dev/null 2>&1; then
    CONTAINER_CLI="podman"
  elif command -v docker >/dev/null 2>&1; then
    CONTAINER_CLI="docker"
  else
    echo "Error: neither podman nor docker is installed."
    exit 1
  fi
fi

echo "==> Building image with $CONTAINER_CLI: $IMAGE_NAME"
# Must run from repo root, one level up from this script
cd "$(dirname "$0")/.."
"$CONTAINER_CLI" build -f deployment/Dockerfile -t "$IMAGE_NAME" .

echo ""
echo "==> Saving image to deployment/$OUTPUT_FILE ..."
"$CONTAINER_CLI" save "$IMAGE_NAME" | gzip > "deployment/$OUTPUT_FILE"

echo ""
echo "Done! Transfer this file to the target server:"
echo "  deployment/$OUTPUT_FILE"
echo ""
echo "  Size: $(du -sh "deployment/$OUTPUT_FILE" | cut -f1)"
