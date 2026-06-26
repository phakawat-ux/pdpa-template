// TODO: แก้ CONSENT_KEY ให้ unique ต่อ app เช่น "my-app-cookie-consent-v1"
// TODO: แก้ POLICY_VERSION ให้ตรงกับวันที่ Privacy Policy ล่าสุดของคุณ
// TODO: เชื่อม updateConsentMutation กับ API ของคุณ (หรือลบ mutation ออก ถ้าต้องการ localStorage-only)
// TODO: เปลี่ยน href="/privacy" ให้ตรง route ของคุณ

import { useState, useEffect } from "react";
import { X, Cookie, ChevronDown, ChevronUp, Shield, BarChart2, Megaphone } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface CookieConsentState {
  necessary: true; // always true — cannot be false per PDPA necessary cookies rule
  analytics: boolean;
  marketing: boolean;
}

const CONSENT_KEY = "cookie-consent-v1"; // TODO: เปลี่ยนให้ unique ต่อ app
const POLICY_VERSION = "2026-01-01"; // TODO: อัปเดตวันที่นี้เมื่อ Privacy Policy เปลี่ยน

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [consent, setConsent] = useState<CookieConsentState>({
    necessary: true,
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    const saved = localStorage.getItem(CONSENT_KEY);
    if (!saved) {
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
    try {
      const parsed = JSON.parse(saved);
      if (parsed.policyVersion !== POLICY_VERSION) {
        const timer = setTimeout(() => setIsVisible(true), 1000);
        return () => clearTimeout(timer);
      }
    } catch {
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const saveConsent = (consentData: CookieConsentState) => {
    const safeConsent: CookieConsentState = { ...consentData, necessary: true };
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ ...safeConsent, policyVersion: POLICY_VERSION }));
    // TODO: ส่ง consent ไปยัง API ของคุณถ้าต้องการบันทึก server-side
    // await fetch('/api/consent', { method: 'POST', body: JSON.stringify(safeConsent) });
    setIsVisible(false);
  };

  const handleAcceptAll = () => {
    const all: CookieConsentState = { necessary: true, analytics: true, marketing: true };
    setConsent(all);
    saveConsent(all);
  };

  const handleRejectAll = () => {
    const minimal: CookieConsentState = { necessary: true, analytics: false, marketing: false };
    setConsent(minimal);
    saveConsent(minimal);
  };

  const handleSavePreferences = () => saveConsent(consent);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-background/98 backdrop-blur-sm border-t shadow-xl animate-in slide-in-from-bottom duration-500">
      <div className="container max-w-5xl mx-auto">
        <div className="flex flex-col gap-4">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 hidden sm:block">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Cookie className="w-5 h-5 text-primary" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-base">เราใช้คุกกี้เพื่อพัฒนาประสบการณ์ของคุณ</h3>
              <p className="text-sm text-muted-foreground mt-1">
                เราใช้คุกกี้และเทคโนโลยีที่คล้ายกันเพื่อให้บริการและปรับปรุงเว็บไซต์{" "}
                <Link href="/privacy" className="text-primary hover:underline">
                  นโยบายความเป็นส่วนตัว {/* TODO: เปลี่ยน route นี้ */}
                </Link>
              </p>
            </div>
            <Button onClick={handleRejectAll} variant="ghost" size="icon" className="shrink-0 -mt-1" aria-label="ปิด">
              <X className="w-4 h-4" />
            </Button>
          </div>

          {showDetails && (
            <div className="grid gap-3 sm:grid-cols-3 mt-1 p-4 rounded-lg bg-muted/50 border">
              <div className="flex items-start gap-3 p-3 rounded-md bg-background border">
                <Shield className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <Label className="font-semibold text-sm cursor-default">คุกกี้ที่จำเป็น</Label>
                    <Switch checked={true} disabled aria-label="คุกกี้ที่จำเป็น" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">จำเป็นสำหรับการทำงานของเว็บไซต์ ไม่สามารถปิดได้</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-md bg-background border">
                <BarChart2 className="h-4 w-4 text-blue-600 mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <Label htmlFor="analytics-toggle" className="font-semibold text-sm cursor-pointer">คุกกี้วิเคราะห์</Label>
                    <Switch id="analytics-toggle" checked={consent.analytics} onCheckedChange={(v) => setConsent((c) => ({ ...c, analytics: v }))} aria-label="คุกกี้วิเคราะห์" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">ช่วยให้เราเข้าใจการใช้งานเว็บไซต์เพื่อปรับปรุงบริการ</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-md bg-background border">
                <Megaphone className="h-4 w-4 text-orange-600 mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <Label htmlFor="marketing-toggle" className="font-semibold text-sm cursor-pointer">คุกกี้การตลาด</Label>
                    <Switch id="marketing-toggle" checked={consent.marketing} onCheckedChange={(v) => setConsent((c) => ({ ...c, marketing: v }))} aria-label="คุกกี้การตลาด" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">ใช้สำหรับแสดงโฆษณาที่เกี่ยวข้องกับความสนใจของคุณ</p>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => setShowDetails((v) => !v)} className="text-muted-foreground hover:text-foreground">
              {showDetails ? <><ChevronUp className="h-4 w-4 mr-1" />ซ่อนรายละเอียด</> : <><ChevronDown className="h-4 w-4 mr-1" />ตั้งค่าคุกกี้</>}
            </Button>
            <div className="flex-1" />
            {showDetails && (
              <Button onClick={handleSavePreferences} variant="outline" size="sm">บันทึกการตั้งค่า</Button>
            )}
            <Button onClick={handleRejectAll} variant="outline" size="sm">ปฏิเสธทั้งหมด</Button>
            <Button onClick={handleAcceptAll} size="sm">ยอมรับทั้งหมด</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
