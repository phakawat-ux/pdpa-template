# PDPA Template

Template สำหรับ React + TypeScript apps ที่ต้องการ compliance กับ **พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)**

Copied from production usage in [Billthai-Manus](https://github.com/phakawat-ux/Billthai-Manus)

---

## ไฟล์ใน Template นี้

| ไฟล์ | หน้าที่ | Route แนะนำ |
|---|---|---|
| `components/CookieConsent.tsx` | Cookie consent banner | แสดงอัตโนมัติ (bottom) |
| `pages/PrivacyPolicy.tsx` | นโยบายความเป็นส่วนตัว (TH/EN) | `/privacy` |
| `pages/PrivacyRights.tsx` | ฟอร์มยื่นสิทธิ์ PDPA (7 สิทธิ์) | `/privacy/rights` |
| `pages/PrivacySettings.tsx` | ดาวน์โหลดข้อมูล + ลบบัญชี | `/account/privacy` |
| `pages/TermsOfService.tsx` | เงื่อนไขการใช้บริการ (TH/EN) | `/terms` |

---

## TODO — สิ่งที่ต้องปรับเมื่อ copy ไปใช้ใน project ใหม่

### 1. ข้อมูลบริษัท / DPO
ค้นหาและแทนที่ทุกไฟล์:
```
BillThai Co., Ltd.        → ชื่อบริษัทของคุณ
support@billthai.biz      → support email ของคุณ
privacy@billthai.biz      → DPO email ของคุณ
0611583250                → เบอร์โทรของคุณ
BillThai.biz              → ชื่อผลิตภัณฑ์/แบรนด์
```

### 2. `CookieConsent.tsx`
- [ ] แก้ `POLICY_VERSION` ให้ตรงกับวันที่ Privacy Policy ล่าสุดของคุณ
- [ ] แก้ `CONSENT_KEY` ให้ unique ต่อ app (เช่น `"my-app-cookie-consent-v1"`)
- [ ] เชื่อม `updateConsentMutation` กับ tRPC router ของคุณ (หรือ REST API)
- [ ] เปลี่ยน `/privacy` link ให้ตรง route ของคุณ

### 3. `PrivacyPolicy.tsx` และ `TermsOfService.tsx`
- [ ] เปลี่ยน "ปรับปรุงล่าสุด" / "Last updated" ให้ตรงวันที่จริง
- [ ] แก้ตาราง Data Retention ให้ตรงกับ data ที่ app ของคุณเก็บ
- [ ] ถ้าไม่ใช้ `useLanguage()` hook — แทนด้วย i18n library ที่คุณใช้
- [ ] ถ้าไม่ต้องการ bilingual — ลบ conditional `language === 'th'` ออก

### 4. `PrivacyRights.tsx`
- [ ] เปลี่ยน `fetch('/api/trpc/system.notifyOwner', ...)` ให้ชี้ไปยัง API ของคุณ
  - ต้องการแค่ส่ง email/notification ไปยัง DPO เมื่อมีคำร้อง
- [ ] แทนที่ `trpc.auth.me.useQuery()` ด้วย auth hook ของคุณ

### 5. `PrivacySettings.tsx`
- [ ] เปลี่ยน `/api/user/data-export` ให้ชี้ไปยัง endpoint ของคุณ
- [ ] เปลี่ยน `/api/user/me` (DELETE) ให้ชี้ไปยัง endpoint ลบ account ของคุณ
- [ ] แก้ชื่อ downloaded file: `billthai-my-data-...json` → `your-app-my-data-...json`

### 6. Dependencies ที่ต้องมี
```
- React 18+
- TypeScript
- Tailwind CSS
- shadcn/ui (Button, Card, Switch, Label, Badge, AlertDialog, etc.)
- lucide-react
- wouter (หรือ react-router-dom — ปรับ import ตาม router ที่ใช้)
- sonner (toast) หรือ เปลี่ยนเป็น toast library ที่ใช้
```

---

## โครงสร้างที่แนะนำ

```
client/src/
├── components/
│   └── CookieConsent.tsx       ← วางใน App.tsx ทุก route
└── pages/
    ├── PrivacyPolicy.tsx        ← route: /privacy
    ├── PrivacyRights.tsx        ← route: /privacy/rights
    ├── PrivacySettings.tsx      ← route: /account/privacy (auth required)
    └── TermsOfService.tsx       ← route: /terms
```

## วิธีใช้ CookieConsent

```tsx
// App.tsx
import { CookieConsent } from '@/components/CookieConsent';

export default function App() {
  return (
    <>
      <Router />
      <CookieConsent />  {/* วางไว้นอก router — จะแสดงทุก page */}
    </>
  );
}
```

---

## กฎหมายอ้างอิง

- พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)
- มาตรา 19 — ความยินยอม
- มาตรา 30 — สิทธิ์เข้าถึงข้อมูล
- มาตรา 32 — สิทธิ์คัดค้าน
- มาตรา 33 — สิทธิ์ลบข้อมูล
- มาตรา 34 — สิทธิ์จำกัดการประมวลผล
- มาตรา 35 — สิทธิ์แก้ไขข้อมูล
- มาตรา 36 — สิทธิ์รับโอนข้อมูล
