# คู่มือการ Deploy แอป Family Care บน GitHub Pages

## ขั้นตอนการ Setup

### 1. สร้าง Repository บน GitHub

1. ไปที่ https://github.com และ login
2. คลิก "New repository" หรือ "+" ที่มุมขวาบน
3. ตั้งชื่อ repository เช่น `family-care-app`
4. เลือก Public (สำหรับ GitHub Pages ฟรี)
5. **อย่า**เลือก "Initialize this repository with a README" (เพราะเรามีโค้ดอยู่แล้ว)
6. คลิก "Create repository"

### 2. เชื่อมต่อโปรเจคกับ GitHub

เปิด Terminal/Command Prompt ในโฟลเดอร์โปรเจคแล้วรันคำสั่ง:

```bash
# เริ่มต้น Git repository (ถ้ายังไม่ได้ทำ)
git init

# เพิ่มไฟล์ทั้งหมดเข้า Git
git add .

# Commit ไฟล์
git commit -m "Initial commit - Family Care App"

# เชื่อมต่อกับ GitHub repository (แทน YOUR-USERNAME ด้วยชื่อ GitHub ของคุณ)
git remote add origin https://github.com/YOUR-USERNAME/family-care-app.git

# เปลี่ยน branch เป็น main
git branch -M main

# Push ขึ้น GitHub
git push -u origin main
```

### 3. ตั้งค่า GitHub Pages

1. ไปที่ GitHub repository ของคุณ
2. คลิกที่แท็บ "Settings"
3. คลิกที่ "Pages" ในเมนูด้านซ้าย
4. ที่ส่วน "Source" เลือก "GitHub Actions" (แทน "Deploy from a branch")
5. คลิก "Save"

### 4. Setup Secrets (ถ้าต้องการใช้ Supabase จริง)

ถ้าคุณต้องการใช้ Supabase จริง (ไม่ใช่ demo mode):

1. ไปที่ repository Settings
2. คลิก "Secrets and variables" → "Actions"
3. คลิก "New repository secret"
4. เพิ่ม secrets ต่อไปนี้:
   - `VITE_SUPABASE_URL`: URL ของ Supabase project
   - `VITE_SUPABASE_ANON_KEY`: Anonymous key ของ Supabase project

**หมายเหตุ**: ถ้าไม่ได้ตั้ง secrets ระบบจะใช้ demo mode อัตโนมัติ

### 5. Deploy

เมื่อ push โค้ดขึ้น GitHub แล้ว GitHub Actions จะทำงานอัตโนมัติ:

```bash
# ทุกครั้งที่มีการเปลี่ยนแปลง
git add .
git commit -m "อธิบายการเปลี่ยนแปลง"
git push
```

ตรวจสอบสถานะการ deploy:
1. ไปที่แท็บ "Actions" ใน repository
2. ดูว่า workflow กำลังทำงานหรือเสร็จแล้ว
3. ถ้าสำเร็จ เว็บจะอยู่ที่: `https://YOUR-USERNAME.github.io/family-care-app/`

### 6. ตั้งค่า Base Path (สำคัญ!)

เพื่อให้แอปทำงานบน GitHub Pages ได้ถูกต้อง เพิ่มไฟล์ `vite.config.ts`:

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/family-care-app/', // เปลี่ยนเป็นชื่อ repository ของคุณ
});
```

หรือถ้าใช้ custom domain ให้ตั้งเป็น:
```typescript
base: '/',
```

## การอัพเดทแอป

เมื่อต้องการอัพเดท:

```bash
git add .
git commit -m "Update: รายละเอียดการแก้ไข"
git push
```

GitHub Actions จะ deploy ใหม่อัตโนมัติ (ใช้เวลาประมาณ 2-5 นาที)

## Troubleshooting

### แอปไม่แสดงหลัง deploy
- ตรวจสอบว่า `base` ใน vite.config.ts ตรงกับชื่อ repository
- ตรวจสอบว่าเลือก "GitHub Actions" เป็น source ใน Pages settings

### Build ล้มเหลว
- ตรวจสอบ logs ใน Actions tab
- ตรวจสอบว่า dependencies ใน package.json ครบถ้วน
- ตรวจสอบว่าไม่มี TypeScript errors

### หน้าขาวเปล่า (Blank page)
- เปิด Browser Console (F12) ดู errors
- มักเกิดจากปัญหา base path ไม่ถูกต้อง

## Demo Mode vs Production Mode

### Demo Mode (Default)
- ใช้ localStorage แทน database
- ไม่ต้องตั้งค่า Supabase
- เหมาะสำหรับทดสอบและ demo

### Production Mode (ต้องตั้ง Secrets)
- ใช้ Supabase database จริง
- ข้อมูลถาวรและ sync ระหว่างอุปกรณ์
- ต้องมี Supabase project และ secrets

## Custom Domain (ถ้าต้องการ)

1. ซื้อ domain จากที่ต่างๆ เช่น Namecheap, GoDaddy
2. ตั้งค่า DNS:
   - Type: A
   - Name: @
   - Value: 185.199.108.153 (และ 3 IPs อื่นของ GitHub)
3. เพิ่ม `CNAME` file ในโฟลเดอร์ `public/`:
   ```
   yourdomain.com
   ```
4. ใน GitHub Pages settings ใส่ custom domain
5. รอ DNS propagation (24-48 ชั่วโมง)

## ติดต่อและสนับสนุน

หากมีปัญหาหรือคำถาม:
- เปิด Issue ใน GitHub repository
- ตรวจสอบ documentation ใน README.md
- ดู logs ใน Actions tab สำหรับ debug

---

**หมายเหตุ**: GitHub Pages ให้บริการฟรีสำหรับ public repositories และมีข้อจำกัด:
- ขนาดเว็บไซต์ไม่เกิน 1 GB
- Bandwidth ไม่เกิน 100 GB/เดือน
- Build ไม่เกิน 10 ครั้ง/ชั่วโมง
