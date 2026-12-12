@echo off
set "PATH=C:\Program Files\nodejs;%PATH%"
cd /d "%~dp0"
echo Starting Innovara Service React Website...
npm.cmd run dev
pause
