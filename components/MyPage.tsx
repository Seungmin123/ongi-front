import { useState, useEffect } from "react";
import { User, Mail, Flame, Bookmark, ChefHat, Settings, LogOut, MessageSquare, FileText } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { userApi, MyPageResponse, MyPageStatsResponse } from "../lib/api";
import { toast } from "sonner";

interface MyPageProps {
  onNavigate: (page: "change-password" | "home" | "login" | "my-recipes" | "saved") => void;
}

export function MyPage({ onNavigate }: MyPageProps) {
  const [profile, setProfile] = useState<MyPageResponse | null>(null);
  const [stats, setStats] = useState<MyPageStatsResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const [meRes, statsRes] = await Promise.all([
          userApi.getMe(['SUMMARY', 'BASIC']),
          userApi.getStats()
        ]);
        setProfile(meRes);
        setStats(statsRes);
      } catch (error) {
        console.error("Failed to fetch user data:", error);
        toast.error("사용자 정보를 불러오지 못했습니다.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchUserData();
  }, []);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile?.summary) return;

    try {
      await userApi.updateSummary({
        displayName: profile.summary.displayName,
      });
      toast.success("프로필이 업데이트되었습니다!");
    } catch (error) {
      toast.error("업데이트에 실패했습니다.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    toast.success("로그아웃 되었습니다.");
    onNavigate("login");
  };

  const myPosts = [
    { id: 1, title: "김치찌개 맛있게 끓이는 법 질문", date: "2024-01-15", views: 45, comments: 3 },
    { id: 2, title: "오늘 저녁 메뉴 추천해주세요", date: "2024-01-14", views: 32, comments: 5 },
  ];

  const myComments = [
    { id: 1, content: "정말 맛있어 보이네요! 따라해볼게요.", postTitle: "초간단 계란볶음밥", date: "2024-01-15" },
    { id: 2, content: "좋은 정보 감사합니다.", postTitle: "파스타 면 삶는 꿀팁", date: "2024-01-13" },
  ];

  if (isLoading) return <div className="min-h-screen flex items-center justify-center">로딩 중...</div>;

  const summary = profile?.summary;

  return (
    <div className="min-h-screen bg-[#FDFBF7] py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border border-[#E8DCC4]">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <Avatar className="w-24 h-24">
              <AvatarImage src={summary?.profileImageUrl} />
              <AvatarFallback className="bg-gradient-to-br from-[#8B7355] to-[#6B5842] text-[#F5EDE2] text-2xl">
                {summary?.displayName?.charAt(0) || "U"}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 text-center md:text-left">
              <h1 className="mb-2 text-[#5D4E37]">{summary?.displayName}</h1>
              <p className="text-[#8B7355] mb-4">{summary?.email}</p>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                <Button variant="outline" size="sm" className="border-[#E8DCC4] text-[#8B7355]">
                  <Settings className="w-4 h-4 mr-2" />
                  프로필 편집
                </Button>
                <Button variant="outline" size="sm" onClick={handleLogout} className="border-[#E8DCC4] text-[#8B7355]">
                  <LogOut className="w-4 h-4 mr-2" />
                  로그아웃
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="bg-white shadow-sm border border-[#E8DCC4] flex flex-wrap h-auto p-1">
            <TabsTrigger value="profile" className="flex-1 data-[state=active]:bg-[#F5EDE2] data-[state=active]:text-[#5D4E37]">프로필 정보</TabsTrigger>
            <TabsTrigger value="security" className="flex-1 data-[state=active]:bg-[#F5EDE2] data-[state=active]:text-[#5D4E37]">보안</TabsTrigger>
            <TabsTrigger value="my-content" className="flex-1 data-[state=active]:bg-[#F5EDE2] data-[state=active]:text-[#5D4E37]">내 콘텐츠</TabsTrigger>
            <TabsTrigger value="activity" className="flex-1 data-[state=active]:bg-[#F5EDE2] data-[state=active]:text-[#5D4E37]">내 활동</TabsTrigger>
            <TabsTrigger value="stats" className="flex-1 data-[state=active]:bg-[#F5EDE2] data-[state=active]:text-[#5D4E37]">내 통계</TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <Card className="border-[#E8DCC4]">
              <CardHeader>
                <CardTitle className="text-[#5D4E37]">프로필 정보</CardTitle>
                <CardDescription className="text-[#8B7355]">내 정보를 수정할 수 있습니다</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-[#5D4E37]">이름</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B7355]" />
                      <Input
                        id="name"
                        className="pl-10 bg-[#F5EDE2] border-[#E8DCC4]"
                        value={summary?.displayName || ""}
                        onChange={(e) => setProfile(prev => prev ? {
                          ...prev,
                          summary: prev.summary ? { ...prev.summary, displayName: e.target.value } : undefined
                        } : null)}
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
                        className="pl-10 bg-[#F5EDE2] border-[#E8DCC4]"
                        value={summary?.email || ""}
                        disabled
                      />
                    </div>
                  </div>
                  <Button type="submit" className="bg-[#8B7355] hover:bg-[#6B5842] text-[#F5EDE2]">
                    저장하기
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security">
            <Card className="border-[#E8DCC4]">
              <CardHeader>
                <CardTitle className="text-[#5D4E37]">보안 설정</CardTitle>
                <CardDescription className="text-[#8B7355]">비밀번호 및 보안 설정을 관리합니다</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  variant="outline"
                  className="w-full justify-start border-[#E8DCC4] text-[#8B7355]"
                  onClick={() => onNavigate("change-password")}
                >
                  <Flame className="w-4 h-4 mr-2" />
                  비밀번호 변경
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* My Content Tab */}
          <TabsContent value="my-content">
            <Card className="border-[#E8DCC4]">
              <CardHeader>
                <CardTitle className="text-[#5D4E37]">내 콘텐츠</CardTitle>
                <CardDescription className="text-[#8B7355]">내가 작성하고 저장한 레시피를 관리합니다</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  variant="outline"
                  className="w-full justify-start border-[#E8DCC4] text-[#8B7355]"
                  onClick={() => onNavigate("my-recipes")}
                >
                  <ChefHat className="w-4 h-4 mr-2" />
                  내가 작성한 레시피
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start border-[#E8DCC4] text-[#8B7355]"
                  onClick={() => onNavigate("saved")}
                >
                  <Bookmark className="w-4 h-4 mr-2" />
                  저장한 레시피
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Activity Tab */}
          <TabsContent value="activity">
            <Card className="border-[#E8DCC4]">
              <CardHeader>
                <CardTitle className="text-[#5D4E37]">내 활동</CardTitle>
                <CardDescription className="text-[#8B7355]">커뮤니티 활동 내역을 확인합니다</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="posts" className="w-full">
                  <TabsList className="bg-[#FAF6F0] mb-6 border border-[#E8DCC4] w-full justify-start">
                    <TabsTrigger value="posts" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">내가 쓴 글</TabsTrigger>
                    <TabsTrigger value="comments" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">내가 쓴 댓글</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="posts" className="space-y-4">
                    {myPosts.map(post => (
                      <div key={post.id} className="flex items-center justify-between p-4 bg-white rounded-lg border border-[#E8DCC4] hover:shadow-md transition-shadow cursor-pointer">
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-[#8B7355]" />
                          <div>
                            <p className="font-medium text-[#4A3F2E]">{post.title}</p>
                            <p className="text-xs text-[#A39382]">{post.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-[#8B7355]">
                          <span>조회 {post.views}</span>
                          <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3" /> {post.comments}</span>
                        </div>
                      </div>
                    ))}
                  </TabsContent>

                  <TabsContent value="comments" className="space-y-4">
                    {myComments.map(comment => (
                      <div key={comment.id} className="p-4 bg-white rounded-lg border border-[#E8DCC4] hover:shadow-md transition-shadow cursor-pointer">
                        <div className="flex items-start gap-3">
                          <MessageSquare className="w-5 h-5 text-[#8B7355] mt-1" />
                          <div>
                            <p className="text-[#4A3F2E] mb-1">{comment.content}</p>
                            <div className="flex items-center gap-2 text-xs text-[#A39382]">
                              <span className="text-[#8B7355] font-medium">{comment.postTitle}</span>
                              <span>·</span>
                              <span>{comment.date}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Stats Tab */}
          <TabsContent value="stats">
            <Card className="border-[#E8DCC4]">
              <CardHeader>
                <CardTitle className="text-[#5D4E37]">내 활동 통계</CardTitle>
                <CardDescription className="text-[#8B7355]">레시피 활동 내역을 확인하세요</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-[#F5EDE2] rounded-lg p-6 text-center">
                    <ChefHat className="w-8 h-8 text-[#8B7355] mx-auto mb-2" />
                    <p className="text-3xl mb-1 text-[#5D4E37]">{stats?.recipeCount || 0}</p>
                    <p className="text-sm text-[#8B7355]">작성한 레시피</p>
                  </div>
                  <div className="bg-[#F5EDE2] rounded-lg p-6 text-center">
                    <Bookmark className="w-8 h-8 text-[#8B7355] mx-auto mb-2" />
                    <p className="text-3xl mb-1 text-[#5D4E37]">{stats?.bookmarkCount || 0}</p>
                    <p className="text-sm text-[#8B7355]">저장한 레시피</p>
                  </div>
                  <div className="bg-[#F5EDE2] rounded-lg p-6 text-center">
                    <Settings className="w-8 h-8 text-[#8B7355] mx-auto mb-2" />
                    <p className="text-3xl mb-1 text-[#5D4E37]">{stats?.totalViews || 0}</p>
                    <p className="text-sm text-[#8B7355]">총 조회수</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
