@echo off
chcp 65001 >nul
echo Pornesc update-ul de-cumparat. Dureaza cateva minute, nu inchide fereastra.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0update-zilnic.ps1" -Forta
echo.
echo Gata. Jurnalul e in tools\jurnal-update.txt
pause
