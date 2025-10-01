# ✅ Checklist: Deploy Family Care App

## 📋 ก่อน Deploy - ตรวจสอบว่าพร้อมหรือยัง

### ✅ ซอฟต์แวร์ที่ต้องมี
- [ ] Git ติดตั้งแล้ว (ตรวจสอบด้วย `git --version`)
- [ ] Node.js ติดตั้งแล้ว (ไม่บังคับ แต่แนะนำ)
- [ ] มี GitHub account

### ✅ Repository
- [x] Repository สร้างแล้วที่: https://github.com/kingnahee67-a11y/family-care-app
- [x] Repository เป็น Public
- [x] ไฟล์ package.json อัพเดทแล้ว
- [x] Base path ใน vite.config.ts ถูกต้อง

### ✅ ไฟล์ที่จำเป็น
- [x] `.github/workflows/deploy.yml` - GitHub Actions
- [x] `public/404.html` - Client-side routing
- [x] `.gitignore` - Ignore files
- [x] `deploy.sh` & `deploy.bat` - Deploy scripts
- [x] คู่มือครบถ้วน

---

## 🚀 ขั้นตอน Deploy - ทำตามลำดับ

### ขั้นตอนที่ 1: Push โค้ดขึ้น GitHub
- [ ] เปิด Terminal/Command Prompt ในโฟลเดอร์โปรเจค
- [ ] รันคำสั่ง deploy (เลือก 1 วิธี):
  - [ ] **วิธีที่ 1:** ดับเบิลคลิก `deploy.bat` (Windows)
  - [ ] **วิธีที่ 1:** รัน `./deploy.sh` (Mac/Linux)
  - [ ] **วิธีที่ 2:** Copy-paste คำสั่งจาก DEPLOY-NOW.md
- [ ] ตรวจสอบว่า push สำเร็จ (ไม่มี error)

### ขั้นตอนที่ 2: เปิดใช้งาน GitHub Pages
- [ ] ไปที่: https://github.com/kingnahee67-a11y/family-care-app/settings/pages
- [ ] Source: เลือก "GitHub Actions"
- [ ] บันทึกการตั้งค่า (auto-save)

### ขั้นตอนที่ 3: ตรวจสอบการ Deploy
- [ ] ไปที่: https://github.com/kingnahee67-a11y/family-care-app/actions
- [ ] เห็น workflow "Deploy to GitHub Pages" กำลังทำงาน
- [ ] รอจนสถานะเป็น ✅ สีเขียว (2-5 นาที)
- [ ] ไม่มี error ใน workflow

### ขั้นตอนที่ 4: ทดสอบเว็บ
- [ ] เปิด: https://kingnahee67-a11y.github.io/family-care-app/
- [ ] หน้าเว็บโหลดได้ (ไม่ใช่หน้าขาวเปล่า)
- [ ] ระบบล็อกอินทำงาน
- [ ] สามารถกรอกชื่อและเบอร์โทรได้
- [ ] สามารถยืนยัน OTP ได้
- [ ] เลือกโหมดผู้ใช้ได้

### ขั้นตอนที่ 5: ทดสอบฟีเจอร์หลัก
- [ ] หน้าหลัก (Home) แสดงผลถูกต้อง
- [ ] ปุ่มออกกำลังกายใช้งานได้
- [ ] บันทึกสุขภาพใช้งานได้
- [ ] เชื่อมต่อครอบครัวใช้งานได้
- [ ] การตั้งค่าใช้งานได้
- [ ] ออกจากระบบแล้วกลับมาล็อกอินใหม่ได้

---

## 📱 ทดสอบบนมือถือ

### iOS
- [ ] เปิดลิงก์บน Safari
- [ ] หน้าจอแสดงผลถูกต้อง
- [ ] ปุ่มกดได้ (ไม่เล็กเกินไป)
- [ ] เพิ่มเป็น Home Screen App ได้
- [ ] เปิดจาก Home Screen ใช้งานได้

### Android
- [ ] เปิดลิงก์บน Chrome
- [ ] หน้าจอแสดงผลถูกต้อง
- [ ] ปุ่มกดได้
- [ ] เพิ่มเป็น Home Screen App ได้
- [ ] เปิดจาก Home Screen ใช้งานได้

---

## 🎯 ทดสอบ User Flow

### โหมดผู้สูงอายุ
- [ ] ล็อกอินได้
- [ ] เห็นปุ่มใหญ่ชัดเจน
- [ ] กดปุ่มออกกำลังกายได้
- [ ] เลือกประเภทการออกกำลังกายได้
- [ ] บันทึกการออกกำลังกายสำเร็จ
- [ ] บันทึกข้อมูลสุขภาพได้
- [ ] ดูคู่มือการใช้งานได้
- [ ] ออกจากระบบได้

### โหมดครอบครัว
- [ ] ล็อกอินได้
- [ ] เห็น Dashboard
- [ ] เห็นข้อมูลสุขภาพ
- [ ] เห็นกราฟการออกกำลังกาย
- [ ] เห็นสถิติต่างๆ
- [ ] สลับไปโหมดผู้สูงอายุได้
- [ ] ออกจากระบบได้

---

## 🔄 ทดสอบการอัพเดท

- [ ] แก้ไขโค้ด (เช่น เปลี่ยนข้อความในหน้า Home)
- [ ] รัน `git add .`
- [ ] รัน `git commit -m "Test update"`
- [ ] รัน `git push`
- [ ] ตรวจสอบที่ Actions tab ว่า deploy ใหม่
- [ ] รอ deploy เสร็จ
- [ ] Refresh เว็บและเห็นการเปลี่ยนแปลง

---

## 🌐 ทดสอบ Performance

- [ ] เว็บโหลดเร็วพอ (< 5 วินาที)
- [ ] รูปภาพแสดงผลถูกต้อง
- [ ] ไม่มี Console errors (F12 → Console)
- [ ] Navigation ระหว่างหน้าราบรื่น
- [ ] Animation ทำงานถูกต้อง

---

## 🎨 ทดสอบ UI/UX

### Desktop
- [ ] หน้าจอไม่กว้างเกินไป (max-width ทำงาน)
- [ ] Center อยู่กลางจอ
- [ ] ดูสวยงาม

### Mobile
- [ ] เต็มหน้าจอ
- [ ] ไม่มี horizontal scroll
- [ ] ปุ่มกดง่าย (ไม่เล็กเกินไป)
- [ ] Text อ่านง่าย
- [ ] ใช้งานสะดวก

---

## 🔐 ทดสอบ Security & Privacy

- [ ] ไม่มี API keys แสดงใน console
- [ ] ไม่มี sensitive data ใน URL
- [ ] Demo mode ใช้งานได้โดยไม่ต้อง login จริง
- [ ] ข้อมูลเก็บใน localStorage (demo mode)

---

## 📊 ทดสอบ Demo Mode

- [ ] ล็อกอินด้วยชื่อและเบอร์อะไรก็ได้
- [ ] OTP ใช้ 123456 ได้ตลอด
- [ ] ข้อมูลบันทึกอยู่หลัง refresh
- [ ] Clear localStorage ทำให้ข้อมูลหาย
- [ ] ล็อกอินใหม่แล้วข้อมูลเป็นของ user ใหม่

---

## ✅ เสร็จสิ้น!

เมื่อ checklist ทั้งหมดเป็น ✅ แสดงว่าแอปพร้อมใช้งานแล้ว!

### 🎉 URL ของคุณ:
```
https://kingnahee67-a11y.github.io/family-care-app/
```

### 📱 แชร์ให้เพื่อนๆ:
- คัดลอกลิงก์ข้างบน
- ส่งให้ครอบครัวทดสอบ
- รับ feedback เพื่อปรับปรุง

---

## 🐛 พบปัญหา?

ถ้าเจอปัญหาข้างบนไม่ผ่าน:

1. อ่าน error message ให้ละเอียด
2. ดูที่ [DEPLOY-NOW.md](./DEPLOY-NOW.md) หัวข้อ Troubleshooting
3. ตรวจสอบ Actions tab ว่ามี error อะไร
4. [เปิด Issue](https://github.com/kingnahee67-a11y/family-care-app/issues) บน GitHub

---

## 💡 Tips

- ✅ ใช้ Hard Refresh หากไม่เห็นการเปลี่ยนแปลง: `Ctrl+Shift+R`
- ✅ ทดสอบบนหลาย browser (Chrome, Safari, Firefox)
- ✅ ทดสอบบนหลายขนาดหน้าจอ
- ✅ ทดสอบทั้ง portrait และ landscape mode (mobile)
- ✅ ให้คนอื่นทดสอบด้วย (user testing)

---

**สำเร็จแล้ว! 🎊**

Family Care App ของคุณพร้อมใช้งานและแชร์แล้ว! 💙
