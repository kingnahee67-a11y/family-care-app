# คู่มือการพัฒนาแอป Family Care

## วิธีการเริ่มต้น Development

### 1. Clone โปรเจค

```bash
git clone https://github.com/YOUR-USERNAME/family-care-app.git
cd family-care-app
```

### 2. ติดตั้ง Dependencies

```bash
npm install
```

### 3. ตั้งค่า Environment Variables

```bash
# Copy ไฟล์ตัวอย่าง
cp .env.example .env.local

# แก้ไขค่าใน .env.local ตามต้องการ
```

### 4. รัน Development Server

```bash
npm run dev
```

เปิดเบราว์เซอร์ที่ `http://localhost:3000`

## โครงสร้างโปรเจค

```
family-care-app/
├── components/          # React components
│   ├── ui/             # ShadCN UI components
│   ├── LoginScreen.tsx
│   ├── HomeScreen.tsx
│   └── ...
├── lib/                # Utilities and configs
│   ├── supabase-demo.ts    # Demo mode (localStorage)
│   ├── supabase-real.ts    # Production mode (Supabase)
│   └── config.ts           # App configuration
├── styles/             # CSS files
│   └── globals.css
├── public/             # Static assets
├── .github/            # GitHub Actions workflows
└── App.tsx            # Main app component
```

## การพัฒนาฟีเจอร์ใหม่

### 1. สร้าง Branch ใหม่

```bash
git checkout -b feature/your-feature-name
```

### 2. เขียนโค้ด

- สร้าง Component ใหม่ใน `/components`
- ใช้ TypeScript สำหรับ type safety
- ใช้ Tailwind CSS สำหรับ styling
- ทดสอบใน Mobile view (responsive design)

### 3. Testing

- ทดสอบใน elderly mode และ family mode
- ทดสอบบนหน้าจอขนาดต่างๆ (mobile, tablet)
- ทดสอบทั้ง demo mode และ production mode

### 4. Commit และ Push

```bash
git add .
git commit -m "feat: รายละเอียดฟีเจอร์ใหม่"
git push origin feature/your-feature-name
```

### 5. สร้าง Pull Request

1. ไปที่ GitHub repository
2. คลิก "Pull requests" → "New pull request"
3. เลือก branch ที่สร้าง
4. อธิบายการเปลี่ยนแปลง
5. รอ review และ merge

## Coding Standards

### TypeScript

```typescript
// ✅ ดี - มี type definitions
interface User {
  id: string;
  name: string;
  phone: string;
}

function greetUser(user: User): string {
  return `สวัสดี ${user.name}`;
}

// ❌ ไม่ดี - ไม่มี types
function greetUser(user) {
  return `สวัสดี ${user.name}`;
}
```

### Components

```tsx
// ✅ ดี - แยก Component, มี Props interface
interface ButtonProps {
  text: string;
  onClick: () => void;
}

export function CustomButton({ text, onClick }: ButtonProps) {
  return (
    <button onClick={onClick} className="px-4 py-2 bg-blue-500">
      {text}
    </button>
  );
}

// ❌ ไม่ดี - ทุกอย่างใน 1 component
export function Page() {
  return (
    <div>
      <button onClick={() => console.log('click')}>Click</button>
      {/* ... 500+ lines of code ... */}
    </div>
  );
}
```

### Styling

```tsx
// ✅ ดี - ใช้ Tailwind classes
<div className="flex items-center justify-between p-4 bg-white rounded-lg">
  <h2 className="text-xl font-semibold">Title</h2>
</div>

// ❌ ไม่ดี - inline styles
<div style={{ display: 'flex', padding: '16px' }}>
  <h2 style={{ fontSize: '20px' }}>Title</h2>
</div>
```

### Thai Language Support

- ใช้ภาษาไทยสำหรับ UI text
- ใช้ฟอนต์ที่รองรับภาษาไทย (Nunito, Sarabun, Noto Sans Thai)
- ทดสอบว่าข้อความไทยแสดงผลถูกต้อง

## การทดสอบ

### Manual Testing Checklist

- [ ] หน้าจอ Login - ตรวจสอบ validation
- [ ] OTP Verification - ตรวจสอบระบบยืนยัน
- [ ] User Selection - เปลี่ยนโหมดได้
- [ ] Elderly Mode - ปุ่มใหญ่ ใช้งานง่าย
- [ ] Family Mode - Dashboard แสดงข้อมูลถูกต้อง
- [ ] Exercise Screen - บันทึกการออกกำลังกายได้
- [ ] Health Records - บันทึกข้อมูลสุขภาพได้
- [ ] Family Connect - เพิ่มเพื่อนและแชทได้
- [ ] Notifications - แจ้งเตือนทำงาน
- [ ] Responsive - ใช้งานได้บน mobile

### Browser Testing

ทดสอบบน:
- Chrome (Android, iOS, Desktop)
- Safari (iOS, macOS)
- Firefox
- Edge

## Git Commit Messages

ใช้ Conventional Commits:

```
feat: เพิ่มฟีเจอร์ใหม่
fix: แก้ไข bug
docs: อัพเดท documentation
style: เปลี่ยนแปลง styling
refactor: ปรับโครงสร้างโค้ด
test: เพิ่ม tests
chore: อัพเดท dependencies
```

ตัวอย่าง:
```bash
git commit -m "feat: เพิ่มระบบแจ้งเตือนแบบ real-time"
git commit -m "fix: แก้ไขปัญหาชื่อหายเมื่อกรอกเบอร์โทร"
git commit -m "docs: อัพเดทคู่มือการ deploy"
```

## Code Review Checklist

ก่อน submit Pull Request ตรวจสอบ:

- [ ] โค้ดทำงานได้ถูกต้อง
- [ ] ไม่มี TypeScript errors
- [ ] ไม่มี Console errors
- [ ] Responsive design ทำงานได้
- [ ] ทดสอบทั้ง 2 โหมด (elderly & family)
- [ ] Code clean และมี comments ที่จำเป็น
- [ ] ไม่มี hardcoded values (ใช้ config)
- [ ] ใช้ environment variables สำหรับ sensitive data

## Performance Guidelines

- ใช้ `useState` และ `useEffect` อย่างถูกต้อง
- Memoize expensive calculations ด้วย `useMemo`
- ใช้ `useCallback` สำหรับ functions ที่ส่งเป็น props
- Lazy load components ที่ไม่จำเป็นต้องโหลดทันที
- Optimize images (ใช้ WebP, compress)
- ลด bundle size (code splitting)

## Accessibility (A11y)

- ใช้ semantic HTML
- เพิ่ม aria-labels ที่จำเป็น
- รองรับ keyboard navigation
- ขนาดตัวอักษรใหญ่พอสำหรับผู้สูงอายุ
- สีตัดกันชัดเจน (contrast ratio)
- ปุ่มขนาดใหญ่ (min 44x44px)

## การติดต่อ

หากมีคำถามหรือต้องการความช่วยเหลือ:
- เปิด Issue บน GitHub
- ดู documentation ใน README.md
- ติดต่อทีมพัฒนา

---

ขอบคุณที่ร่วมพัฒนาแอป Family Care! 💙
