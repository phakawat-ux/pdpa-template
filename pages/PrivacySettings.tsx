// TODO: เปลี่ยน /api/user/data-export ให้ชี้ไปยัง endpoint ของคุณ
// TODO: เปลี่ยน /api/user/me (DELETE) ให้ชี้ไปยัง endpoint ลบ account ของคุณ
// TODO: แก้ชื่อ downloaded file: billthai-my-data → your-app-my-data

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";

export default function PrivacySettings() {
  const { toast } = useToast();
  const [exportData, setExportData] = useState<object | null>(null);

  const exportMutation = useMutation({
    mutationFn: () =>
      // TODO: เปลี่ยน URL นี้
      fetch("/api/user/data-export", { method: "GET" }).then((r) => r.json()),
    onSuccess: (data: any) => {
      setExportData(data);
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `your-app-my-data-${new Date().toISOString().slice(0, 10)}.json`; // TODO: แก้ชื่อไฟล์
      a.click();
      URL.revokeObjectURL(url);
      toast({ title: "ดาวน์โหลดข้อมูลสำเร็จ", description: "" });
    },
    onError: () => toast({ title: "เกิดข้อผิดพลาด", description: "" }),
  });

  const deleteMutation = useMutation({
    mutationFn: () =>
      // TODO: เปลี่ยน URL นี้
      fetch("/api/user/me", { method: "DELETE" }).then((r) => r.json()),
    onSuccess: () => {
      toast({ title: "ลบบัญชีสำเร็จ" });
      window.location.href = "/";
    },
    onError: () => toast({ title: "ลบบัญชีไม่สำเร็จ", description: "" }),
  });

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-2">ตั้งค่าความเป็นส่วนตัว</h1>
      <p className="text-sm text-gray-500 mb-8">จัดการข้อมูลส่วนบุคคลของคุณตามสิทธิ์ภายใต้ พ.ร.บ. PDPA</p>

      <div className="border rounded-lg p-6 mb-6">
        <h2 className="font-semibold mb-1">📥 ดาวน์โหลดข้อมูลของฉัน</h2>
        <p className="text-sm text-gray-500 mb-4">รับสำเนาข้อมูลทั้งหมดที่เราเก็บไว้ในรูปแบบ JSON</p>
        <Button onClick={() => exportMutation.mutate()} disabled={exportMutation.isPending} variant="outline">
          {exportMutation.isPending ? "กำลังเตรียมข้อมูล..." : "ดาวน์โหลดข้อมูลของฉัน"}
        </Button>
      </div>

      <div className="border border-red-200 rounded-lg p-6 bg-red-50">
        <h2 className="font-semibold text-red-700 mb-1">🗑️ ลบบัญชีและข้อมูลทั้งหมด</h2>
        <p className="text-sm text-red-600 mb-4">การดำเนินการนี้ไม่สามารถย้อนกลับได้</p>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" disabled={deleteMutation.isPending}>
              {deleteMutation.isPending ? "กำลังลบ..." : "ลบบัญชีของฉัน"}
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>ยืนยันการลบบัญชี</AlertDialogTitle>
              <AlertDialogDescription>ข้อมูลทั้งหมดจะถูกลบถาวรและไม่สามารถกู้คืนได้</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>ยกเลิก</AlertDialogCancel>
              <AlertDialogAction onClick={() => deleteMutation.mutate()} className="bg-red-600 hover:bg-red-700">ยืนยัน ลบบัญชี</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
