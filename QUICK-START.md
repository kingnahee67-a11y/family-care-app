# 🚀 Quick Start - Family Care App

## ใช้งานได้ทันที! (Demo Mode)

แอปพร้อมใช้งานในโหมด Demo แล้ว ไม่ต้องตั้งค่าอะไรเพิ่มเติม

### 📱 วิธีใช้งาน Demo

1. **ล็อกอิน**
   - ใส่ชื่อใดๆ (เช่น: สมชาย)
   - ใส่เบอร์โทรใดๆ (เช่น: 0812345678)
   - กดส่ง OTP

2. **ยืนยันตัวตน**
   - ใส่รหัส OTP 6 หลักใดๆ (เช่น: 123456)
   - กดยืนยัน

3. **เลือกโหมดผู้ใช้**
   - **โหมดผู้สูงอายุ**: UI ใหญ่ ใช้งานง่าย
   - **โหมดครอบครัว**: Dashboard ติดตามสุขภาพ

4. **เริ่มใช้งาน**
   - ทดลองออกกำลังกาย
   - บันทึกข้อมูลสุขภาพ
   - เพิ่มเพื่อน/ครอบครัว
   - ส่งข้อความ

### ✨ ฟีเจอร์ที่ใช้งานได้ (Demo Mode)

- ✅ ระบบล็อกอิน/ล็อกเอาท์
- ✅ **Persistent Sessions** (ไม่ต้องล็อกอินซ้ำ)
- ✅ บันทึกการออกกำลังกาย
- ✅ บันทึกข้อมูลสุขภาพ
- ✅ เพิ่มเพื่อนและครอบครัว
- ✅ ระบบแชทและข้อความด่วน
- ✅ การแจ้งเตือนแบบ real-time
- ✅ สลับโหมดผู้ใช้งาน
- ✅ ข้อมูลบันทึกใน localStorage (คงอยู่)

### 🔄 การเปลี่ยนเป็นโหมด Production

หากต้องการใช้ Supabase จริงสำหรับ:
- Real-time sync ระหว่างอุปกรณ์หลายเครื่อง
- Cloud storage ข้อมูล
- ระบบ authentication ที่แข็งแกร่ง

**วิธีเปลี่ยน:**

1. **สร้าง Supabase Project**
   - ไปที่ [supabase.com](https://supabase.com)
   - สร้าง project ใหม่
   - คัดลอก URL และ anon key

2. **แก้ไขไฟล์ config**
   ```typescript
   // แก้ไขไฟล์ /lib/config.ts
   export const SUPABASE_CONFIG = {
     url: 'https://your-project.supabase.co', // URL จริง
     anonKey: 'your-anon-key-here',           // Key จริง
     isProduction: true                        // เปลี่ยนเป็น true
   }
   ```

3. **ตั้งค่า Database**
   - ไปที่ Supabase Dashboard > SQL Editor
   - รันคำสั่งใน `supabase-schema.sql`

4. **เปิดใช้งาน Phone Authentication**
   - ไปที่ Authentication > Settings
   - เปิดใช้งาน Phone provider
   - ตั้งค่า SMS provider

### 🛠️ Troubleshooting

**ปัญหา: ไม่สามารถล็อกอินได้**
- ลองใช้เบอร์โทรและ OTP ใหม่
- ตรวจสอบ console log ใน browser

**ปัญหา: ข้อมูลหายไป**
- ตรวจสอบว่า localStorage ไม่ถูกลบ
- อย่าใช้ Private/Incognito mode

**ปัญหา: การแจ้งเตือนไม่ทำงาน**
- ตรวจสอบการตั้งค่าในหน้า Settings
- ลองรีเฟรชหน้าเว็บ

### 📞 Support

หากพบปัญหา:
1. ตรวจสอบ console log (F12)
2. อ่าน `SETUP-GUIDE.md` สำหรับรายละเอียด
3. ดู `CHANGELOG.md` สำหรับการอัพเดท

---

**🎯 เป้าหมาย:** แอปนี้ออกแบบให้ใช้งานง่าย สำหรับผู้สูงอายุและครอบครัว  
**📱 รองรับ:** มือถือทุกขนาด, PWA-ready  
**🔒 ความปลอดภัย:** ข้อมูลแยกตามผู้ใช้, Session ที่ปลอดภัย