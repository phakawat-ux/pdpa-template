// TODO: แทนที่ข้อมูลบริษัท:
//   "BillThai Co., Ltd." → ชื่อบริษัทของคุณ
//   "support@billthai.biz" → support email ของคุณ
//   "privacy@billthai.biz" → DPO email ของคุณ
//   "0611583250" → เบอร์โทรของคุณ
//   "BillThai.biz" → ชื่อแบรนด์ของคุณ
// TODO: อัปเดต "ปรับปรุงล่าสุด" / "Last updated" ให้ตรงวันที่จริง
// TODO: แก้ตาราง Data Retention ให้ตรงกับข้อมูลที่ app ของคุณเก็บ
// TODO: ถ้าไม่ใช้ useLanguage() hook — แทนด้วย i18n library ที่คุณใช้
// TODO: แก้ Logo src, href, และชื่อ app ใน header

import { Link } from "wouter";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="container mx-auto px-4 py-3">
          <Link href="/">
            <div className="flex items-center gap-3 w-fit cursor-pointer">
              {/* TODO: แทนที่ logo src */}
              <img src="/logo.png" alt="Your App" className="h-8 w-auto" />
              <span className="text-base font-bold text-foreground tracking-tight">
                Your App {/* TODO: แทนที่ชื่อแบรนด์ */}
              </span>
            </div>
          </Link>
        </div>
      </header>

      <div className="container max-w-4xl mx-auto py-12 px-4">
        {/* Thai Content */}
        <h1 className="text-4xl font-bold mb-8">นโยบายความเป็นส่วนตัว</h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-muted-foreground mb-6">ปรับปรุงล่าสุด: [วันที่] {/* TODO */}</p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. ข้อมูลที่เราเก็บรวบรวม</h2>
            <p className="mb-4">เราเก็บรวบรวมข้อมูลส่วนบุคคลที่คุณให้ไว้โดยตรง รวมถึง:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>ชื่อ-นามสกุล</li>
              <li>ที่อยู่อีเมล</li>
              <li>หมายเลขโทรศัพท์</li>
              <li>[TODO: เพิ่มประเภทข้อมูลที่ app ของคุณเก็บ]</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">2. วัตถุประสงค์ในการใช้ข้อมูล</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>[TODO: ระบุวัตถุประสงค์ที่ตรงกับ app ของคุณ]</li>
              <li>ปฏิบัติตามกฎหมายและข้อบังคับที่เกี่ยวข้อง</li>
              <li>ป้องกันการฉ้อโกงและรักษาความปลอดภัยของระบบ</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">3. การเปิดเผยข้อมูล</h2>
            <p className="mb-4">เราจะไม่เปิดเผยข้อมูลส่วนบุคคลของคุณให้กับบุคคลที่สาม ยกเว้น:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>เมื่อได้รับความยินยอมจากคุณ</li>
              <li>เพื่อปฏิบัติตามกฎหมายหรือคำสั่งศาล</li>
              <li>กับผู้ให้บริการที่ช่วยในการดำเนินงาน ภายใต้ข้อตกลงรักษาความลับ</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">4. สิทธิของเจ้าของข้อมูล</h2>
            <p className="mb-4">ภายใต้ พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 คุณมีสิทธิ:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>สิทธิในการเข้าถึงข้อมูลส่วนบุคคล (มาตรา 30)</li>
              <li>สิทธิในการขอแก้ไขข้อมูล (มาตรา 35)</li>
              <li>สิทธิในการลบข้อมูล (มาตรา 33)</li>
              <li>สิทธิในการระงับการใช้ข้อมูล (มาตรา 34)</li>
              <li>สิทธิในการโอนย้ายข้อมูล (มาตรา 36)</li>
              <li>สิทธิในการคัดค้านการประมวลผล (มาตรา 32)</li>
              <li>สิทธิในการถอนความยินยอม (มาตรา 19)</li>
            </ul>
            <p className="mt-4 text-sm">
              เพื่อใช้สิทธิ์ กรุณา{" "}
              <a href="/privacy/rights" className="text-primary font-medium hover:underline">ยื่นคำร้องสิทธิ์ข้อมูลส่วนบุคคล</a>
              {" "}เราจะดำเนินการภายใน 30 วัน
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">5. ระยะเวลาการเก็บรักษาข้อมูล</h2>
            <p className="mb-4">TODO: ระบุตารางระยะเวลาการเก็บข้อมูลตาม data ที่ app ของคุณเก็บ</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">6. ผู้ควบคุมข้อมูลส่วนบุคคล</h2>
            <div className="bg-muted p-4 rounded-lg">
              <p><strong>[TODO: ชื่อบริษัท]</strong></p>
              <p>ที่อยู่: [TODO: ที่อยู่]</p>
              <p>อีเมล: [TODO: support email]</p>
              <p>อีเมล DPO: [TODO: privacy email]</p>
              <p>โทร: [TODO: เบอร์โทร]</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
