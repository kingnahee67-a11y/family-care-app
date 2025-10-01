#!/bin/bash

# 🚀 Deploy Family Care App to GitHub Pages
# ใช้สคริปต์นี้เพื่อ push โค้ดไปยัง GitHub

echo "🎉 Family Care App - GitHub Deployment Script"
echo "=============================================="
echo ""

# ตรวจสอบว่ามี git หรือไม่
if ! command -v git &> /dev/null; then
    echo "❌ Git ไม่ได้ติดตั้งในระบบ"
    echo "กรุณาติดตั้ง Git จาก: https://git-scm.com/"
    exit 1
fi

echo "📋 ขั้นตอนที่ 1: Initialize Git repository..."
if [ ! -d .git ]; then
    git init
    echo "✅ Git repository initialized"
else
    echo "✅ Git repository already exists"
fi

echo ""
echo "📦 ขั้นตอนที่ 2: Adding all files..."
git add .
echo "✅ Files added"

echo ""
echo "💾 ขั้นตอนที่ 3: Committing changes..."
git commit -m "🎉 Initial commit - Family Care App ready for deployment"
echo "✅ Changes committed"

echo ""
echo "🌿 ขั้นตอนที่ 4: Setting main branch..."
git branch -M main
echo "✅ Main branch set"

echo ""
echo "🔗 ขั้นตอนที่ 5: Adding remote origin..."
if git remote | grep -q "origin"; then
    echo "⚠️  Remote 'origin' already exists, updating..."
    git remote set-url origin https://github.com/kingnahee67-a11y/family-care-app.git
else
    git remote add origin https://github.com/kingnahee67-a11y/family-care-app.git
fi
echo "✅ Remote origin set"

echo ""
echo "🚀 ขั้นตอนที่ 6: Pushing to GitHub..."
echo "กรุณารอสักครู่..."

if git push -u origin main; then
    echo ""
    echo "=============================================="
    echo "🎉 SUCCESS! โค้ดถูก push ขึ้น GitHub แล้ว!"
    echo "=============================================="
    echo ""
    echo "📍 ขั้นตอนต่อไป:"
    echo ""
    echo "1. ไปที่: https://github.com/kingnahee67-a11y/family-care-app"
    echo "2. คลิก 'Settings' → 'Pages'"
    echo "3. Source: เลือก 'GitHub Actions'"
    echo "4. รอ deploy เสร็จ (2-5 นาที)"
    echo ""
    echo "🌐 เว็บของคุณจะพร้อมใช้งานที่:"
    echo "👉 https://kingnahee67-a11y.github.io/family-care-app/"
    echo ""
    echo "🔍 ตรวจสอบความคืบหน้า:"
    echo "👉 https://github.com/kingnahee67-a11y/family-care-app/actions"
    echo ""
else
    echo ""
    echo "=============================================="
    echo "⚠️  มีปัญหาในการ push"
    echo "=============================================="
    echo ""
    echo "💡 วิธีแก้:"
    echo ""
    echo "ถ้า repository มีข้อมูลอยู่แล้ว ให้รัน:"
    echo "git pull origin main --allow-unrelated-histories"
    echo "git push -u origin main"
    echo ""
    echo "ถ้าติด permission denied ให้รัน:"
    echo "git remote set-url origin https://github.com/kingnahee67-a11y/family-care-app.git"
    echo "git push -u origin main"
    echo ""
fi

echo "📚 อ่านคู่มือเพิ่มเติม: DEPLOY-NOW.md"
echo ""
