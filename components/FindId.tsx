import { useState } from "react";
import { Flame, Mail, ArrowLeft, User } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { authApi } from "../lib/api";
import { toast } from "sonner";

interface FindIdProps {
  onNavigate: (page: "login") => void;
}

export function FindId({ onNavigate }: FindIdProps) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await authApi.findId(name, email);
      setIsSent(true);
      toast.success("아이디 안내 메일이 발송되었습니다.");
    } catch (error: any) {
      toast.error(error?.message || "아이디 찾기에 실패했습니다.");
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
          <CardTitle className="text-2xl text-[#5D4E37]">아이디 찾기</CardTitle>
          <CardDescription className="text-[#8B7355]">가입 시 등록한 이름과 정보를 안내받을 이메일을 입력해주세요</CardDescription>
        </CardHeader>
        <CardContent>
          {!isSent ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-[#5D4E37]">이름 (닉네임)</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B7355]" />
                  <Input
                    id="name"
                    placeholder="이름을 입력하세요"
                    className="pl-10 bg-[#F5EDE2] border-[#E8DCC4]"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-[#5D4E37]">안내받을 이메일</Label>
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
                {isLoading ? "처리 중..." : "아이디 찾기 요청"}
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
            <div className="space-y-4 text-center">
              <div className="bg-[#F5EDE2] border border-[#E8DCC4] rounded-lg p-6">
                <Mail className="w-12 h-12 text-[#8B7355] mx-auto mb-4" />
                <p className="text-[#5D4E37] font-medium mb-2">안내 메일 발송 완료</p>
                <p className="text-sm text-[#8B7355]">
                  입력하신 정보와 일치하는 계정이 있을 경우, <strong>{email}</strong>로 아이디 정보를 보내드렸습니다.
                </p>
              </div>
              <Button
                className="w-full bg-[#8B7355] hover:bg-[#6B5842] text-[#F5EDE2]"
                onClick={() => onNavigate("login")}
              >
                로그인하러 가기
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}