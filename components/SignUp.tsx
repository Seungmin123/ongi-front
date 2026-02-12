import { useState } from "react";
import { Flame, Mail, Lock, User } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { authApi } from "../lib/api";
import { toast } from "sonner";

interface SignUpProps {
  onNavigate: (page: "login" | "email-verification" | "home", data?: any) => void;
}

export function SignUp({ onNavigate }: SignUpProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.error("비밀번호가 일치하지 않습니다.");
      return;
    }

    setIsLoading(true);
    try {
      await authApi.requestEmailVerify(formData.email);
      toast.success("인증 코드가 이메일로 전송되었습니다.");
      onNavigate("email-verification", formData);
    } catch (error: any) {
      toast.error(error?.message || "인증 요청에 실패했습니다.");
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
          <CardTitle className="text-2xl text-[#5D4E37]">회원가입</CardTitle>
          <CardDescription className="text-[#8B7355]">온기와 함께 요리를 시작해보세요</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-[#5D4E37]">이름</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B7355]" />
                <Input
                  id="name"
                  type="text"
                  placeholder="이름을 입력하세요"
                  className="pl-10 bg-[#F5EDE2] border-[#E8DCC4]"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-[#5D4E37]">이메일</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B7355]" />
                <Input
                  id="email"
                  type="email"
                  placeholder="이메일을 입력하세요"
                  className="pl-10 bg-[#F5EDE2] border-[#E8DCC4]"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-[#5D4E37]">비밀번호</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B7355]" />
                <Input
                  id="password"
                  type="password"
                  placeholder="비밀번호를 입력하세요"
                  className="pl-10 bg-[#F5EDE2] border-[#E8DCC4]"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-[#5D4E37]">비밀번호 확인</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B7355]" />
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="비밀번호를 다시 입력하세요"
                  className="pl-10 bg-[#F5EDE2] border-[#E8DCC4]"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  required
                />
              </div>
            </div>
            <Button type="submit" className="w-full bg-[#8B7355] hover:bg-[#6B5842] text-[#F5EDE2]">
              가입하기
            </Button>
            <div className="text-center text-sm text-[#8B7355]">
              이미 계정이 있으신가요?{" "}
              <button
                type="button"
                onClick={() => onNavigate("login")}
                className="text-[#8B7355] hover:text-[#6B5842] hover:underline"
              >
                로그인
              </button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}