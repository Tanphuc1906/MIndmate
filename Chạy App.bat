@echo off
title MindMate - Dang khoi dong...
color 0B
cls

echo.
echo  ==========================================
echo     MINDMATE - Ung dung Suc khoe Tam ly
echo  ==========================================
echo.
echo  Dang khoi dong, vui long cho...
echo.

cd /d "e:\app moblie"

:: Kiem tra thu muc dist
if not exist "dist\index.html" (
    color 0C
    echo  [LOI] Khong tim thay thu muc dist!
    echo  Vui long lien he nguoi phat trien.
    echo.
    pause
    exit /b 1
)

:: Kiem tra caddy.exe
if not exist "server\caddy.exe" (
    color 0C
    echo  [LOI] Khong tim thay server\caddy.exe
    echo  Vui long lien he nguoi phat trien.
    echo.
    pause
    exit /b 1
)

:: Mo trinh duyet sau 1.5 giay
start /b "" cmd /c "timeout /t 2 /nobreak >nul && start http://localhost:8080"

echo  Server dang chay tai: http://localhost:8080
echo.
echo  De TAT app: Nhan Ctrl+C hoac dong cua so nay.
echo.

:: Chay Caddy server phuc vu thu muc dist
server\caddy.exe file-server --root dist --listen :8080

echo.
echo  Server da dung. Nhan phim bat ky de dong...
pause >nul
