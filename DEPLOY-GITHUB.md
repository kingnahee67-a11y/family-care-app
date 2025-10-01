# 🚀 Deploy แอป Family Care บน GitHub Pages

## ขั้นตอนง่ายๆ เพียง 5 นาที!

### ขั้นตอนที่ 1: เตรียม Repository

เปิด Terminal/Command Prompt ในโฟลเดอร์โปรเจค แล้วรันคำสั่ง:

```bash
# สร้าง Git repository
git init

# เพิ่มไฟล์ทั้งหมด
git add .

# Commit
git commit -m "🎉 Initial commit - Family Care App"
```

---

### ขั้นตอนที่ 2: สร้าง GitHub Repository

1. ไปที่ https://github.com/new
2. ตั้งชื่อ repository: `family-care-app` (หรือชื่ออื่นที่คุณชอบ)
3. เลือก **Public** (สำหรับ GitHub Pages ฟรี)
4. **อย่า**เลือก "Initialize this repository with a README"
5. คลิก **"Create repository"**

---

### ขั้นตอนที่ 3: เชื่อมต่อและ Push

**แทนที่ `YOUR-USERNAME` ด้วยชื่อ GitHub ของคุณ:**

```bash
git remote add origin https://github.com/YOUR-USERNAME/family-care-app.git
git branch -M main
git push -u origin main
```

ตัวอย่าง:
```bash
# ถ้าชื่อ GitHub ของคุณคือ "johndoe"
git remote add origin https://github.com/johndoe/family-care-app.git
git branch -M main
git push -u origin main
```

---

### ขั้นตอนที่ 4: เปิดใช้งาน GitHub Pages

1. ไปที่ repository ใน GitHub (https://github.com/YOUR-USERNAME/family-care-app)
2. คลิก **Settings** (แท็บด้านบน)
3. เลื่อนลงหา **Pages** ในเมนูด้านซ้าย และคลิก
4. ที่ส่วน **"Build and deployment"** → **Source**
5. เลือก **"GitHub Actions"** (แทน "Deploy from a branch")
6. ไม่ต้องกด Save อะไร (มันจะบันทึกอัตโนมัติ)

---

### ขั้นตอนที่ 5: ตรวจสอบการ Deploy

1. ไปที่แท็บ **"Actions"** (ด้านบนสุดของ repository)
2. คุณจะเห็น workflow ชื่อ **"Deploy to GitHub Pages"** กำลังทำงาน 🔄
3. รอจนกว่าจะเป็นสถานะ ✅ สีเขียว (ประมาณ 2-5 นาที)
4. เว็บของคุณพร้อมใช้งานแล้ว! 🎉

**URL ของแอป:**
```
https://YOUR-USERNAME.github.io/family-care-app/
```

ตัวอย่าง: `https://johndoe.github.io/family-care-app/`

---

## 🎨 ขั้นตอนเพิ่มเติม: แก้ Base Path

⚠️ **สำคัญ!** ถ้าคุณตั้งชื่อ repository เป็นอย่างอื่น (ไม่ใช่ `family-care-app`)

1. เปิดไฟล์ `vite.config.ts`
2. แก้บรรทัดที่ 9:

```typescript
// ถ้า repository ของคุณชื่อ "my-health-app"
base: '/my-health-app/',

// ถ้า repository ของคุณชื่อ "family-care-app" (ค่าเริ่มต้น)
base: '/family-care-app/',
```

3. Save และ push อีกครั้ง:

```bash
git add vite.config.ts
git commit -m "🔧 Update base path"
git push
```

---

## 🔄 วิธีอัพเดทแอป

เมื่อคุณแก้ไขโค้ด:

```bash
git add .
git commit -m "✨ เพิ่มฟีเจอร์ใหม่" # หรืออธิบายสิ่งที่แก้ไข
git push
```

GitHub Actions จะ deploy ใหม่อัตโนมัติ ใช้เวลา 2-5 นาที! ⚡

---

## 🎯 Demo Mode vs Production Mode

### 🟢 Demo Mode (ค่าเริ่มต้น - ใช้งานได้ทันที)

- ✅ ไม่ต้องตั้งค่าอะไรเลย
- ✅ ใช้ localStorage แทน database
- ✅ เหมาะสำหรับทดสอบและ demo
- ⚠️ ข้อมูลเก็บในเครื่อง (ลบแล้วหายไป)

### 🔵 Production Mode (ใช้ Supabase จริง)

ถ้าต้องการใช้ฐานข้อมูลจริงที่ sync ข้ามอุปกรณ์:

1. สร้าง Supabase project ที่ https://supabase.com
2. ไปที่ GitHub repository → **Settings** → **Secrets and variables** → **Actions**
3. คลิก **"New repository secret"**
4. เพิ่ม 2 secrets:
   - Name: `VITE_SUPABASE_URL` → Value: `https://your-project.supabase.co`
   - Name: `VITE_SUPABASE_ANON_KEY` → Value: `your-anon-key`
5. Push code ใหม่เพื่อ redeploy

---

## 🐛 แก้ปัญหา (Troubleshooting)

### ❌ หน้าขาวเปล่า / 404 Error

**สาเหตุ:** Base path ไม่ตรงกับชื่อ repository

**วิธีแก้:**
1. ตรวจสอบชื่อ repository ของคุณ
2. แก้ `base` ใน `vite.config.ts` ให้ตรงกับชื่อ repository
3. Push อีกครั้ง

### ❌ Build Failed ใน Actions

**วิธีแก้:**
1. คลิกที่ workflow ที่ failed
2. อ่าน error message
3. แก้ไข error ตามที่บอก
4. Push อีกครั้ง

### ❌ แอปโหลดช้า

**วิธีแก้:**
- เป็นเรื่องปกติในครั้งแรก
- GitHub Pages ใช้ CDN จะเร็วขึ้นหลังจาก deploy สักพัก

### ❌ ชื่อหายเมื่อกรอกเบอร์โทร

✅ **แก้ไขแล้ว!** อัพเดทไฟล์ LoginScreen.tsx แล้ว

---

## 🌐 Custom Domain (ถ้าต้องการ)

ถ้าคุณมี domain เป็นของตัวเอง:

1. ซื้อ domain (เช่น namecheap.com, godaddy.com)
2. ตั้งค่า DNS Records:
   ```
   Type: A
   Name: @
   Value: 185.199.108.153
   
   Type: A
   Name: @
   Value: 185.199.109.153
   
   Type: A  
   Name: @
   Value: 185.199.110.153
   
   Type: A
   Name: @
   Value: 185.199.111.153
   ```
3. แก้ไฟล์ `public/CNAME`:
   ```
   yourdomain.com
   ```
4. ใน GitHub Pages settings ใส่ custom domain
5. รอ 24-48 ชั่วโมงให้ DNS propagate

---

## 📚 เอกสารเพิ่มเติม

- 📖 [README.md](./README.md) - ภาพรวมและฟีเจอร์
- 📘 [GITHUB-DEPLOYMENT.md](./GITHUB-DEPLOYMENT.md) - คู่มือละเอียด
- 🛠️ [CONTRIBUTING.md](./CONTRIBUTING.md) - คู่มือนักพัฒนา
- ⚙️ [SETUP-GUIDE.md](./SETUP-GUIDE.md) - Setup Supabase

---

## 💡 เคล็ดลับ

- 🔄 ทุกครั้งที่ push GitHub Actions จะ deploy อัตโนมัติ
- ⏱️ รอประมาณ 2-5 นาทีให้ deploy เสร็จ
- 🔍 ดูความคืบหน้าได้ที่แท็บ Actions
- 🎨 ถ้าไม่เห็นการเปลี่ยนแปลง ลอง Hard Refresh (Ctrl+Shift+R)

---

## 🎉 เรียบร้อย!

แอป Family Care ของคุณพร้อมใช้งานแล้ว! 

**แชร์ลิงก์ให้เพื่อนได้เลย:**
```
https://YOUR-USERNAME.github.io/family-care-app/
```

ขอให้สนุกกับการใช้งาน! 💙

---

**ติดปัญหาหรือต้องการความช่วยเหลือ?**
เปิด Issue ใน GitHub repository หรือดูเอกสารใน [README.md](./README.md)
