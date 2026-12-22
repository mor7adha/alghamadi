@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo جاري تشغيل موقع ولوحة تحكم مؤسسة علي يوسف الغامدي للتجارة...
start "" "http://localhost:3000"
node server.js
pause
