#!/bin/zsh

PROJECT_DIR="${0:A:h}"
PORT=4173

echo "Starting DRAFT! from: $PROJECT_DIR"
echo "Open http://localhost:$PORT"
echo "Press Control-C to stop the server."

python3 -m http.server "$PORT" --directory "$PROJECT_DIR"
