import { useState } from "react";
import { Flame, Mail } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { authApi } from "../lib/api";
import { toast } from "sonner";

interface EmailVerificationProps {
  email?: string;
  signUpData?: any;
  onVerified?: () => void;
  onNavigate?: (page: string) => void;
}

export function EmailVerification({ email = "user@example.com", signUpData, onVerified, onNavigate }: EmailVerificationProps) {
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // 1. 이메일 인증 확인 -> signUpToken 획득
      const { signUpToken } = await authApi.confirmEmailVerify(email, code);
      
      // 2. 회원가입 요청 (signUpData가 있을 경우)
      if (signUpData) {
        await authApi.signUp({
          email: signUpData.email,
          password: signUpData.password,
          displayName: signUpData.name, // MemberSignUpRequest 필드명 맞춤
          signUpToken: signUpToken,     // 획득한 토큰 포함
        });
        toast.success("회원가입이 완료되었습니다! 로그인해주세요.");
      } else {
        toast.success("이메일 인증이 완료되었습니다.");
      }

      if (onVerified) {
        onVerified();
      } else {
        onNavigate?.("login");
      }
    } catch (error: any) {
      toast.error(error?.message || "인증에 실패했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setIsLoading(true);
    try {
      await authApi.requestEmailVerify(email);
      toast.success("인증 코드가 재전송되었습니다.");
    } catch (error: any) {
      toast.error("코드 재전송에 실패했습니다.");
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
              <Mail className="w-10 h-10 text-[#F5EDE2]" />
            </div>
          </div>
          <CardTitle className="text-2xl text-[#5D4E37]">이메일 인증</CardTitle>
          <CardDescription className="text-[#8B7355]">
            {email}로 전송된 인증 코드를 입력해주세요
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleVerify} className="space-y-4">
            <div className="space-y-2">
              <Input
                type="text"
                placeholder="6자리 인증 코드"
                className="text-center text-2xl tracking-widest bg-[#F5EDE2] border-[#E8DCC4]"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                maxLength={6}
                required
              />
            </div>
            <Button type="submit" className="w-full bg-[#8B7355] hover:bg-[#6B5842] text-[#F5EDE2]">
              인증하기
            </Button>
            <div className="text-center">
              <button
                type="button"
                onClick={handleResend}
                disabled={isResending}
                className="text-sm text-[#8B7355] hover:text-[#6B5842] hover:underline disabled:opacity-50"
              >
                {isResending ? "전송 중..." : "인증 코드 재전송"}
              </button>
            </div>
            <Button
              type="button"
              variant="outline"
              className="w-full border-[#E8DCC4] text-[#8B7355]"
              onClick={() => onNavigate?.("login")}
            >
              뒤로 가기
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}