import { useState } from "react";
import { Flame, Mail, Lock } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { authApi } from "../lib/api";
import { toast } from "sonner";

interface LoginProps {
  onNavigate: (page: "signup" | "find-id" | "reset-password" | "home") => void;
}

export function Login({ onNavigate }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const tokens = await authApi.login({ email, password });
      
      localStorage.setItem("accessToken", tokens.accessToken);
      localStorage.setItem("refreshToken", tokens.refreshToken);
      
      toast.success("로그인에 성공했습니다!");
      onNavigate("home");
      window.location.reload(); // 상태 동기화를 위해 새로고침 (또는 상위에서 상태 업데이트 함수 제공 필요)
    } catch (error: any) {
      const errorMessage = error?.message || "로그인에 실패했습니다. 다시 시도해주세요.";
      toast.error(errorMessage);
      console.error("Login failed:", error);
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
          <CardTitle className="text-2xl text-[#5D4E37]">온기</CardTitle>
          <CardDescription className="text-[#8B7355]">따뜻한 레시피에 오신 것을 환영합니다</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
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
            <div className="space-y-2">
              <Label htmlFor="password" className="text-[#5D4E37]">비밀번호</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B7355]" />
                <Input
                  id="password"
                  type="password"
                  placeholder="비밀번호를 입력하세요"
                  className="pl-10 bg-[#F5EDE2] border-[#E8DCC4]"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="flex items-center justify-end text-sm gap-1">
              <button
                type="button"
                onClick={() => onNavigate("find-id")}
                className="text-[#8B7355] hover:text-[#6B5842] hover:underline"
              >
                아이디 찾기
              </button>
              <span className="text-[#8B7355]">/</span>
              <button
                type="button"
                onClick={() => onNavigate("reset-password")}
                className="text-[#8B7355] hover:text-[#6B5842] hover:underline"
              >
                비밀번호 재설정
              </button>
            </div>
            <Button type="submit" className="w-full bg-[#8B7355] hover:bg-[#6B5842] text-[#F5EDE2]">
              로그인
            </Button>
            
            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-[#E8DCC4]" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-[#FDFBF7] px-2 text-[#8B7355]">소셜 로그인</span>
              </div>
            </div>

            <div className="space-y-2">
              <Button type="button" className="w-full bg-[#FEE500] hover:bg-[#FDD835] text-[#3c1e1e] border-none font-medium">
                <span className="mr-2">💬</span> 카카오 로그인
              </Button>
              <Button type="button" className="w-full bg-[#03C75A] hover:bg-[#02b351] text-white border-none font-medium">
                <span className="mr-2">N</span> 네이버 로그인
              </Button>
            </div>

            <div className="text-center text-sm text-[#8B7355]">
              계정이 없으신가요?{" "}
              <button
                type="button"
                onClick={() => onNavigate("signup")}
                className="text-[#8B7355] hover:text-[#6B5842] hover:underline"
              >
                회원가입
              </button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}