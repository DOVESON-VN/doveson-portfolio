#!/bin/bash
# DOVESON admin: bấm đúp file này (hoặc chạy: bash admin/START-MAC.command) để mở trang quản lý.
cd "$(dirname "$0")" || exit 1
if ! command -v node >/dev/null 2>&1; then
  osascript -e 'display dialog "Máy chưa cài Node.js (miễn phí). Trình duyệt sẽ mở trang tải về: chọn bản LTS, cài xong rồi chạy lại file này." buttons {"OK"} default button "OK"' >/dev/null 2>&1
  open "https://nodejs.org" 2>/dev/null
  exit 1
fi
if [ ! -d node_modules ]; then
  echo "Lần đầu chạy: đang cài thư viện xử lý ảnh (cần mạng, khoảng 1 phút)..."
  npm install --no-audit --no-fund || { echo "Cài thư viện bị lỗi."; exit 1; }
fi
OPEN_BROWSER=1 node server.mjs
