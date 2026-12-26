@echo off
chcp 65001 >nul
title 区域国别复习室 - 关闭本窗口即停止服务
cd /d "%~dp0"
where python >nul 2>nul
if %errorlevel%==0 (
  echo 正在启动本地服务：http://127.0.0.1:8766/
  echo 浏览器会自动打开；使用期间请不要关闭本窗口。
  start "" http://127.0.0.1:8766/
  python -m http.server 8766 --bind 127.0.0.1
) else (
  echo 未检测到 Python，直接用浏览器打开页面...
  start "" "%~dp0index.html"
)
