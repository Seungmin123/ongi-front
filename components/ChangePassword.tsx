import { useState } from "react";
import { Flame, Lock, ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

interface ChangePasswordProps {
  onNavigate: (page: "mypage" | "login") => void;
}

export function ChangePassword({ onNavigate }: ChangePasswordProps) {
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.newPassword !== formData.confirmPassword) {
      alert("새 비밀번호가 일치하지 않습니다.");
      return;
    }
    console.log("Password change attempted");
    alert("비밀번호가 변경되었습니다!");
    onNavigate("mypage");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5EDE2] via-[#FDFBF7] to-[#F5EDE2] flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md shadow-xl border-[#E8DCC4]">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-[#8B7355] to-[#6B5842] rounded-2xl flex items-center justify-center shadow-lg">
              <Flame className="w-10 h-10 text-[#F5EDE2]" />
            </div>
          </div>
          <CardTitle className="text-2xl text-[#5D4E37]">비밀번호 변경</CardTitle>
          <CardDescription className="text-[#8B7355]">새로운 비밀번호를 입력해주세요</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currentPassword" className="text-[#5D4E37]">현재 비밀번호</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B7355]" />
                <Input
                  id="currentPassword"
                  type="password"
                  placeholder="현재 비밀번호를 입력하세요"
                  className="pl-10 bg-[#F5EDE2] border-[#E8DCC4]"
                  value={formData.currentPassword}
                  onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="newPassword" className="text-[#5D4E37]">새 비밀번호</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B7355]" />
                <Input
                  id="newPassword"
                  type="password"
                  placeholder="새 비밀번호를 입력하세요"
                  className="pl-10 bg-[#F5EDE2] border-[#E8DCC4]"
                  value={formData.newPassword}
                  onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-[#5D4E37]">새 비밀번호 확인</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B7355]" />
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="새 비밀번호를 다시 입력하세요"
                  className="pl-10 bg-[#F5EDE2] border-[#E8DCC4]"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  required
                />
              </div>
            </div>
            <Button type="submit" className="w-full bg-[#8B7355] hover:bg-[#6B5842] text-[#F5EDE2]">
              비밀번호 변경
            </Button>
            <Button
              type="button"
              variant="outline"
              className="w-full border-[#E8DCC4] text-[#8B7355]"
              onClick={() => onNavigate("mypage")}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              마이페이지로 돌아가기
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}