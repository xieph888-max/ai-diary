@echo off
chcp 65001 >nul
title 加密日记 · 本地服务器

echo.
echo   📔 正在启动加密日记本地服务器...
echo.

cd /d "%~dp0"
node dev-server.js

pause
