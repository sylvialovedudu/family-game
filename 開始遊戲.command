#!/bin/bash
cd "$(dirname "$0")"
NODE_BIN="$PWD/.tools/node-v22.21.1-darwin-arm64/bin"
if [ -x "$NODE_BIN/npm" ]; then
  export PATH="$NODE_BIN:$PATH"
fi
if ! command -v npm >/dev/null 2>&1; then
  echo "這台電腦還沒有 Node.js，無法開啟遊戲。"
  echo "請先安裝 Node.js，再雙擊這個檔案。"
  read -r -p "按 Enter 關閉"
  exit 1
fi
if curl -sf -o /dev/null "http://localhost:5173/"; then
  open "http://localhost:5173/"
  exit 0
fi
npm run dev &
server_pid=$!
for _ in 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20; do
  if curl -sf -o /dev/null "http://localhost:5173/"; then
    open "http://localhost:5173/"
    wait "$server_pid"
    exit 0
  fi
  sleep 0.4
done
echo "遊戲頁面未能開啟。"
wait "$server_pid"
