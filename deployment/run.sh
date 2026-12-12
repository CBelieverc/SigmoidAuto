#!/bin/bash
set -e

IMAGE_NAME="sigmoid-auto:latest"
CONTAINER_NAME="sigmoid-auto"
TAR_FILE="sigmoid-auto.tar.gz"
CONTAINER_CLI="${CONTAINER_CLI:-}"

if [ -z "$CONTAINER_CLI" ]; then
  if command -v docker >/dev/null 2>&1; then
    CONTAINER_CLI="docker"
  elif command -v podman >/dev/null 2>&1; then
    CONTAINER_CLI="podman"
  else
    echo "Error: neither docker nor podman is installed."
    exit 1
  fi
fi

# Locate the tar file — same folder as this script
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
TAR_PATH="$SCRIPT_DIR/$TAR_FILE"

if [ ! -f "$TAR_PATH" ]; then
  echo "Error: $TAR_FILE not found in $SCRIPT_DIR"
  echo "Place $TAR_FILE in the same folder as this script and re-run."
  exit 1
fi

echo "==> Loading container image from $TAR_FILE using $CONTAINER_CLI ..."
"$CONTAINER_CLI" load < "$TAR_PATH"

# Stop and remove any existing container with the same name
if "$CONTAINER_CLI" ps -a --format '{{.Names}}' | grep -q "^${CONTAINER_NAME}$"; then
  echo "==> Stopping and removing existing container: $CONTAINER_NAME"
  "$CONTAINER_CLI" stop "$CONTAINER_NAME" 2>/dev/null || true
  "$CONTAINER_CLI" rm "$CONTAINER_NAME" 2>/dev/null || true
fi

echo ""
echo "==> Starting container on port 81 ..."
"$CONTAINER_CLI" run -d -p 81:81 --name "$CONTAINER_NAME" --restart unless-stopped "$IMAGE_NAME"

HOST_IP="$(hostname -I 2>/dev/null | awk '{print $1}')"
echo ""
echo "Done! The app is running at http://${HOST_IP:-localhost}:81"
