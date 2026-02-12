import { useState } from "react";
import { Flame, Mail, Lock, ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { authApi } from "../lib/api";
import { toast } from "sonner";

interface ResetPasswordProps {
  onNavigate: (page: string) => void;
}

export function ResetPassword({ onNavigate }: ResetPasswordProps) {
  const [step, setStep] = useState<"email" | "reset">("email");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    token: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleSendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await authApi.resetPasswordRequest(email);
      toast.success("비밀번호 재설정 메일이 발송되었습니다.");
      setStep("reset");
    } catch (error: any) {
      toast.error(error?.message || "메일 발송에 실패했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.newPassword !== formData.confirmPassword) {
      toast.error("비밀번호가 일치하지 않습니다.");
      return;
    }

    setIsLoading(true);
    try {
      await authApi.resetPasswordConfirm({
        token: formData.token,
        newPassword: formData.newPassword
      });
      toast.success("비밀번호가 성공적으로 변경되었습니다.");
      onNavigate("login");
    } catch (error: any) {
      toast.error(error?.message || "비밀번호 변경에 실패했습니다.");
    } finally {
      setIsLoading(false);
    }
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
          <CardTitle className="text-2xl text-[#5D4E37]">비밀번호 재설정</CardTitle>
          <CardDescription className="text-[#8B7355]">
            {step === "email"
              ? "가입하신 이메일로 재설정 링크를 보내드립니다"
              : "메일로 받은 토큰을 입력하고 새 비밀번호를 설정하세요"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {step === "email" ? (
            <form onSubmit={handleSendEmail} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-[#5D4E37]">이메일</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B7355]" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="이메일을 입력하세요"
                    className="pl-10 bg-[#F5EDE2] border-[#E8DCC4]"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <Button type="submit" disabled={isLoading} className="w-full bg-[#8B7355] hover:bg-[#6B5842] text-[#F5EDE2]">
                {isLoading ? "발송 중..." : "재설정 메일 전송"}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full border-[#E8DCC4] text-[#8B7355]"
                onClick={() => onNavigate("login")}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                로그인으로 돌아가기
              </Button>
            </form>
          ) : (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="token" className="text-[#5D4E37]">재설정 토큰</Label>
                <Input
                  id="token"
                  placeholder="이메일에서 복사한 토큰을 입력하세요"
                  className="bg-[#F5EDE2] border-[#E8DCC4]"
                  value={formData.token}
                  onChange={(e) => setFormData({ ...formData, token: e.target.value })}
                  required
                />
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
              <Button type="submit" disabled={isLoading} className="w-full bg-[#8B7355] hover:bg-[#6B5842] text-[#F5EDE2]">
                {isLoading ? "변경 중..." : "비밀번호 재설정"}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}