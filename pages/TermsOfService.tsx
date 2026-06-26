// TODO: แทนที่ข้อมูลบริษัท:
//   "BillThai.biz" → ชื่อแบรนด์ของคุณ
//   "support@billthai.biz" → support email ของคุณ
//   "0611583250" → เบอร์โทรของคุณ
// TODO: อัปเดต "ปรับปรุงล่าสุด" / "Last updated"
// TODO: แก้หมวด 4 (แพ็กเกจ/ราคา) ให้ตรงกับ pricing ของคุณ
// TODO: แก้หมวด 2 (บริการ) ให้ตรงกับสิ่งที่ app ของคุณทำ
// TODO: ถ้าไม่ใช้ useLanguage() hook — ลบ bilingual logic ออก หรือแทนด้วย i18n ที่คุณใช้

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-4xl mx-auto py-12 px-4">
        <h1 className="text-4xl font-bold mb-8">ข้อกำหนดและเงื่อนไขการใช้บริการ</h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-muted-foreground mb-6">ปรับปรุงล่าสุด: [วันที่] {/* TODO */}</p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. การยอมรับข้อกำหนด</h2>
            <p>การใช้บริการ [ชื่อ app ของคุณ] ถือว่าคุณยอมรับและตกลงที่จะปฏิบัติตามข้อกำหนดและเงื่อนไขนี้</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">2. การให้บริการ</h2>
            <p className="mb-4">[TODO: อธิบายบริการที่ app ของคุณให้]</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">3. บัญชีผู้ใช้</h2>
            <p className="mb-4">คุณมีหน้าที่รับผิดชอบ:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>ให้ข้อมูลที่ถูกต้องและเป็นปัจจุบัน</li>
              <li>รักษาความปลอดภัยของรหัสผ่านและบัญชีของคุณ</li>
              <li>รับผิดชอบต่อกิจกรรมทั้งหมดที่เกิดขึ้นภายใต้บัญชีของคุณ</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">4. แพ็กเกจและการชำระเงิน</h2>
            <p>[TODO: ระบุ pricing plans ของคุณ]</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">5. การใช้งานที่ห้าม</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>ใช้บริการเพื่อวัตถุประสงค์ที่ผิดกฎหมาย</li>
              <li>ละเมิดสิทธิ์ทรัพย์สินทางปัญญาของผู้อื่น</li>
              <li>พยายามเข้าถึงระบบหรือข้อมูลโดยไม่ได้รับอนุญาต</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">6. ข้อจำกัดความรับผิด</h2>
            <p>บริการนี้ให้บริการ "ตามสภาพที่เป็นอยู่" เราไม่รับผิดชอบต่อความเสียหายใดๆ ที่เกิดจากการใช้บริการ</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">7. กฎหมายที่ใช้บังคับ</h2>
            <p>ข้อกำหนดนี้อยู่ภายใต้บังคับของกฎหมายไทย ข้อพิพาทใดๆ จะอยู่ในเขตอำนาจของศาลไทย</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">8. ติดต่อเรา</h2>
            <div className="bg-muted p-4 rounded-lg">
              <p><strong>[TODO: ชื่อบริษัท]</strong></p>
              <p>อีเมล: [TODO: support email]</p>
              <p>โทร: [TODO: เบอร์โทร]</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
