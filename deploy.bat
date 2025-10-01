@echo off
REM 🚀 Deploy Family Care App to GitHub Pages
REM ใช้สคริปต์นี้เพื่อ push โค้ดไปยัง GitHub (สำหรับ Windows)

echo 🎉 Family Care App - GitHub Deployment Script
echo ==============================================
echo.

REM ตรวจสอบว่ามี git หรือไม่
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Git ไม่ได้ติดตั้งในระบบ
    echo กรุณาติดตั้ง Git จาก: https://git-scm.com/
    pause
    exit /b 1
)

echo 📋 ขั้นตอนที่ 1: Initialize Git repository...
if not exist .git (
    git init
    echo ✅ Git repository initialized
) else (
    echo ✅ Git repository already exists
)

echo.
echo 📦 ขั้นตอนที่ 2: Adding all files...
git add .
echo ✅ Files added

echo.
echo 💾 ขั้นตอนที่ 3: Committing changes...
git commit -m "🎉 Initial commit - Family Care App ready for deployment"
echo ✅ Changes committed

echo.
echo 🌿 ขั้นตอนที่ 4: Setting main branch...
git branch -M main
echo ✅ Main branch set

echo.
echo 🔗 ขั้นตอนที่ 5: Adding remote origin...
git remote | find "origin" >nul
if %errorlevel% equ 0 (
    echo ⚠️  Remote 'origin' already exists, updating...
    git remote set-url origin https://github.com/kingnahee67-a11y/family-care-app.git
) else (
    git remote add origin https://github.com/kingnahee67-a11y/family-care-app.git
)
echo ✅ Remote origin set

echo.
echo 🚀 ขั้นตอนที่ 6: Pushing to GitHub...
echo กรุณารอสักครู่...
echo.

git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo ==============================================
    echo 🎉 SUCCESS! โค้ดถูก push ขึ้น GitHub แล้ว!
    echo ==============================================
    echo.
    echo 📍 ขั้นตอนต่อไป:
    echo.
    echo 1. ไปที่: https://github.com/kingnahee67-a11y/family-care-app
    echo 2. คลิก 'Settings' -^> 'Pages'
    echo 3. Source: เลือก 'GitHub Actions'
    echo 4. รอ deploy เสร็จ ^(2-5 นาที^)
    echo.
    echo 🌐 เว็บของคุณจะพร้อมใช้งานที่:
    echo 👉 https://kingnahee67-a11y.github.io/family-care-app/
    echo.
    echo 🔍 ตรวจสอบความคืบหน้า:
    echo 👉 https://github.com/kingnahee67-a11y/family-care-app/actions
    echo.
) else (
    echo.
    echo ==============================================
    echo ⚠️  มีปัญหาในการ push
    echo ==============================================
    echo.
    echo 💡 วิธีแก้:
    echo.
    echo ถ้า repository มีข้อมูลอยู่แล้ว ให้รัน:
    echo git pull origin main --allow-unrelated-histories
    echo git push -u origin main
    echo.
    echo ถ้าติด permission denied ให้รัน:
    echo git remote set-url origin https://github.com/kingnahee67-a11y/family-care-app.git
    echo git push -u origin main
    echo.
)

echo 📚 อ่านคู่มือเพิ่มเติม: DEPLOY-NOW.md
echo.

pause
