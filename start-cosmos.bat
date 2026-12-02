@echo off
title COSMOS // ASTRO-LAB Launcher
color 0B

echo ==================================================
echo      Starting COSMOS // ASTRO-LAB (Backend + UI)
echo ==================================================

:: 1. اجرای سرور بک‌اند در یک پنجره ترمینال جداگانه
start "Cosmos Backend (FastAPI)" cmd /k "cd /d %~dp0backend && if exist venv\Scripts\activate.bat (call venv\Scripts\activate.bat) && uvicorn main:app --reload"

:: 2. مکث کوتاه برای بالا آمدن اولیه پورت 8000
timeout /t 2 /nobreak >nul

:: 3. اجرای سرور فرانت‌اند در پنجره دوم
start "Cosmos Frontend (Vite)" cmd /k "cd /d %~dp0 && npm run dev"

:: 4. باز کردن خودکار آدرس سایت در مرورگر پیش‌فرض پس از 3 ثانیه
timeout /t 3 /nobreak >nul
start http://localhost:5173

echo.
echo [OK] Both servers are running! Close the two terminal windows when finished.
pause