// TODO: เปลี่ยน fetch URL จาก '/api/trpc/system.notifyOwner' ให้ชี้ไปยัง API ของคุณ
//   — ต้องการแค่ส่ง email/notification ถึง DPO เมื่อมีคำร้อง
// TODO: แทนที่ trpc.auth.me.useQuery() ด้วย auth hook ของคุณ
// TODO: แก้ email DPO: privacy@billthai.biz → email DPO ของคุณ
// TODO: แก้ LINE OA ให้ตรง

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { Loader2, Shield, CheckCircle, ArrowLeft, Mail, Phone } from 'lucide-react';
import { Link, useLocation } from 'wouter';

type RightType =
  | 'access'
  | 'rectification'
  | 'erasure'
  | 'portability'
  | 'objection'
  | 'restriction'
  | 'withdraw_consent';

interface RightOption {
  id: RightType;
  titleTh: string;
  titleEn: string;
  descriptionTh: string;
  section: string;
}

const RIGHTS: RightOption[] = [
  { id: 'access', titleTh: 'สิทธิ์ในการเข้าถึงข้อมูล', titleEn: 'Right of Access', descriptionTh: 'ขอสำเนาข้อมูลส่วนบุคคลที่เราเก็บรวบรวมเกี่ยวกับคุณ', section: 'มาตรา 30' },
  { id: 'rectification', titleTh: 'สิทธิ์ในการแก้ไขข้อมูล', titleEn: 'Right to Rectification', descriptionTh: 'ขอแก้ไขข้อมูลส่วนบุคคลที่ไม่ถูกต้องหรือไม่ครบถ้วน', section: 'มาตรา 35' },
  { id: 'erasure', titleTh: 'สิทธิ์ในการลบข้อมูล', titleEn: 'Right to Erasure', descriptionTh: 'ขอให้ลบหรือทำลายข้อมูลส่วนบุคคลของคุณ', section: 'มาตรา 33' },
  { id: 'portability', titleTh: 'สิทธิ์ในการรับข้อมูล', titleEn: 'Right to Data Portability', descriptionTh: 'ขอรับข้อมูลส่วนบุคคลในรูปแบบที่อ่านได้ด้วยเครื่อง', section: 'มาตรา 36' },
  { id: 'objection', titleTh: 'สิทธิ์ในการคัดค้าน', titleEn: 'Right to Object', descriptionTh: 'คัดค้านการเก็บรวบรวม ใช้ หรือเปิดเผยข้อมูลส่วนบุคคลของคุณ', section: 'มาตรา 32' },
  { id: 'restriction', titleTh: 'สิทธิ์ในการจำกัดการประมวลผล', titleEn: 'Right to Restriction', descriptionTh: 'ขอให้ระงับการใช้ข้อมูลส่วนบุคคลของคุณชั่วคราว', section: 'มาตรา 34' },
  { id: 'withdraw_consent', titleTh: 'สิทธิ์ในการถอนความยินยอม', titleEn: 'Right to Withdraw Consent', descriptionTh: 'ถอนความยินยอมที่เคยให้ไว้สำหรับการประมวลผลข้อมูลส่วนบุคคล', section: 'มาตรา 19' },
];

export default function PrivacyRights() {
  const [, setLocation] = useLocation();
  const [selectedRight, setSelectedRight] = useState<RightType | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRight || !name || !email) {
      toast.error('กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }
    setIsSubmitting(true);
    try {
      const rightOption = RIGHTS.find((r) => r.id === selectedRight);
      // TODO: เปลี่ยน URL นี้ให้ชี้ไปยัง API ของคุณ
      const res = await fetch('/api/pdpa/rights-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, rightType: selectedRight, rightTitle: rightOption?.titleTh, section: rightOption?.section, details }),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        throw new Error('Failed to submit');
      }
    } catch {
      toast.error('ไม่สามารถส่งคำร้องได้ กรุณาลองใหม่หรือติดต่อทีมงาน'); // TODO: เปลี่ยน error message
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="container max-w-2xl py-16">
        <Card className="text-center">
          <CardContent className="pt-8 pb-8 space-y-4">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
            <h2 className="text-2xl font-bold">ส่งคำร้องสำเร็จ</h2>
            <p className="text-muted-foreground">เราได้รับคำร้องของคุณแล้ว และจะดำเนินการภายใน <strong>30 วัน</strong> ตามที่กฎหมาย PDPA กำหนด</p>
            <p className="text-sm text-muted-foreground">เราจะติดต่อกลับทางอีเมล <strong>{email}</strong></p>
            <div className="flex gap-3 justify-center mt-4">
              <Button variant="outline" onClick={() => setLocation('/')}><ArrowLeft className="h-4 w-4 mr-2" />กลับหน้าหลัก</Button>
              <Button onClick={() => { setSubmitted(false); setSelectedRight(null); setDetails(''); }}>ยื่นคำร้องอีกครั้ง</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-3xl py-8 space-y-6">
        <div>
          <Button variant="ghost" size="sm" onClick={() => setLocation(-1 as never)} className="mb-4 -ml-2"><ArrowLeft className="h-4 w-4 mr-2" />ย้อนกลับ</Button>
          <div className="flex items-center gap-3">
            <Shield className="h-7 w-7 text-primary" />
            <div>
              <h1 className="text-2xl font-bold">ยื่นคำร้องสิทธิ์ข้อมูลส่วนบุคคล</h1>
              <p className="text-sm text-muted-foreground">ตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)</p>
            </div>
          </div>
        </div>

        <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
          <CardContent className="pt-4 pb-4">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              เราจะดำเนินการตามคำร้องของคุณภายใน <strong>30 วัน</strong> นับจากวันที่ได้รับคำร้อง
            </p>
          </CardContent>
        </Card>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card>
            <CardHeader><CardTitle className="text-base">1. เลือกประเภทสิทธิ์ที่ต้องการใช้</CardTitle><CardDescription>เลือกสิทธิ์ที่ตรงกับคำร้องของคุณ</CardDescription></CardHeader>
            <CardContent className="space-y-3">
              {RIGHTS.map((right) => (
                <div key={right.id} onClick={() => setSelectedRight(right.id)}
                  className={`p-4 rounded-lg border cursor-pointer transition-all ${selectedRight === right.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50 hover:bg-muted/50'}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-sm">{right.titleTh}</span>
                        <span className="text-xs text-muted-foreground">({right.titleEn})</span>
                        <Badge variant="outline" className="text-xs">{right.section}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{right.descriptionTh}</p>
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 mt-0.5 shrink-0 ${selectedRight === right.id ? 'border-primary bg-primary' : 'border-muted-foreground'}`} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">2. ข้อมูลติดต่อ</CardTitle><CardDescription>เพื่อให้เราติดต่อกลับและยืนยันตัวตนของคุณ</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">ชื่อ-นามสกุล *</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="ชื่อ-นามสกุลของคุณ" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">อีเมล *</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@example.com" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="details">รายละเอียดเพิ่มเติม (ไม่บังคับ)</Label>
                <Textarea id="details" value={details} onChange={(e) => setDetails(e.target.value)} placeholder="อธิบายรายละเอียดคำร้องของคุณ" rows={4} />
              </div>
            </CardContent>
          </Card>

          <Button type="submit" disabled={!selectedRight || !name || !email || isSubmitting} className="w-full">
            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Shield className="h-4 w-4 mr-2" />}
            ส่งคำร้อง
          </Button>
        </form>

        <Separator />

        <Card>
          <CardHeader><CardTitle className="text-base">ติดต่อเจ้าหน้าที่คุ้มครองข้อมูล (DPO)</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <a href="mailto:privacy@your-app.com" className="text-sm text-primary hover:underline">privacy@your-app.com {/* TODO: แทนที่ DPO email */}</a>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">[TODO: ช่องทางติดต่ออื่น]</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">เวลาทำการ: วันจันทร์–ศุกร์ 9:00–18:00 น.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
