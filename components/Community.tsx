import { useState } from "react";
import { Pin, ThumbsUp, MessageCircle, ChevronLeft, ChevronRight, Edit } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

export interface CommunityPost {
  id: number;
  title: string;
  author: string;
  content: string;
  category: "korean" | "western" | "japanese" | "chinese" | "dessert" | "all";
  likes: number;
  comments: number;
  isNotice?: boolean;
  isFeatured?: boolean;
  createdAt: string;
}

interface CommunityProps {
  onNavigate: (page: string, postId?: number) => void;
}

const mockPosts: CommunityPost[] = [
  {
    id: 1,
    title: "공지사항: 커뮤니티 이용 규칙 안내",
    author: "관리자",
    content: "커뮤니티를 이용하시는 모든 분들께 감사드립니다...",
    category: "all",
    likes: 125,
    comments: 23,
    isNotice: true,
    createdAt: "2024-01-15",
  },
  {
    id: 2,
    title: "초보자도 쉽게! 김치찌개 황금 레시피",
    author: "요리왕김치",
    content: "오늘은 누구나 쉽게 만들 수 있는 김치찌개 레시피를 공유합니다...",
    category: "korean",
    likes: 342,
    comments: 89,
    isFeatured: true,
    createdAt: "2024-01-14",
  },
  {
    id: 3,
    title: "집에서 만드는 정통 까르보나라",
    author: "파스타러버",
    content: "이탈리아에서 배운 정통 까르보나라 레시피입니다...",
    category: "western",
    likes: 256,
    comments: 67,
    isFeatured: true,
    createdAt: "2024-01-13",
  },
  {
    id: 4,
    title: "불고기 양념 황금비율 공개",
    author: "한식마스터",
    content: "오랜 시간 연구한 불고기 양념의 황금비율을 공유합니다...",
    category: "korean",
    likes: 198,
    comments: 45,
    createdAt: "2024-01-12",
  },
  {
    id: 5,
    title: "초콜릿 케이크 만들 때 꿀팁!",
    author: "베이킹퀸",
    content: "촉촉한 초콜릿 케이크를 만드는 비법을 알려드립니다...",
    category: "dessert",
    likes: 287,
    comments: 52,
    createdAt: "2024-01-11",
  },
  {
    id: 6,
    title: "라멘 육수 제대로 내는 법",
    author: "라멘장인",
    content: "진한 라멘 육수를 집에서 만드는 방법입니다...",
    category: "japanese",
    likes: 223,
    comments: 38,
    createdAt: "2024-01-10",
  },
  {
    id: 7,
    title: "마파두부 맛있게 만들기",
    author: "중식요리사",
    content: "매콤한 마파두부의 정석 레시피를 소개합니다...",
    category: "chinese",
    likes: 165,
    comments: 29,
    createdAt: "2024-01-09",
  },
  {
    id: 8,
    title: "비빔밥 재료 준비 꿀팁",
    author: "한식사랑",
    content: "예쁘고 맛있는 비빔밥을 만드는 재료 준비법입니다...",
    category: "korean",
    likes: 142,
    comments: 31,
    createdAt: "2024-01-08",
  },
];

const categories = [
  { id: "all", name: "전체" },
  { id: "korean", name: "한식" },
  { id: "western", name: "양식" },
  { id: "japanese", name: "일식" },
  { id: "chinese", name: "중식" },
  { id: "dessert", name: "디저트" },
];

export function Community({ onNavigate }: CommunityProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 5;

  const filteredPosts = mockPosts.filter(
    (post) => selectedCategory === "all" || post.category === selectedCategory
  );

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const displayedPosts = filteredPosts.slice(startIndex, startIndex + postsPerPage);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAF6F0] to-white py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl text-[#4A3F2E]">커뮤니티</h1>
            <Button
              onClick={() => onNavigate("community-post-create")}
              className="bg-[#8B6F47] hover:bg-[#6B5842] text-[#F5EDE2]"
            >
              <Edit className="w-4 h-4 mr-2" />
              글쓰기
            </Button>
          </div>
          <p className="text-[#6B5642]">레시피와 요리 팁을 공유해보세요</p>
        </div>

        {/* Category Tabs */}
        <div className="mb-6 overflow-x-auto">
          <div className="flex gap-2 pb-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  setSelectedCategory(category.id);
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all ${
                  selectedCategory === category.id
                    ? "bg-[#8B6F47] text-white"
                    : "bg-white text-[#6B5642] border border-[#D4B896] hover:bg-[#F5EDE2]"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Posts List */}
        <div className="space-y-4">
          {displayedPosts.map((post) => (
            <div
              key={post.id}
              onClick={() => onNavigate("community-post-detail", post.id)}
              className="bg-white rounded-xl p-6 border border-[#E8DCC4] hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="flex items-start gap-3">
                {post.isNotice && (
                  <Pin className="w-5 h-5 text-[#D97757] flex-shrink-0 mt-1" />
                )}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {post.isNotice && (
                      <Badge className="bg-[#D97757] text-white">공지</Badge>
                    )}
                    {post.isFeatured && (
                      <Badge className="bg-[#8B6F47] text-white">추천</Badge>
                    )}
                    <Badge variant="outline" className="border-[#D4B896] text-[#6B5642]">
                      {categories.find(c => c.id === post.category)?.name}
                    </Badge>
                  </div>
                  <h3 className="text-lg text-[#4A3F2E] mb-2">{post.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-[#8B7355]">
                    <span>{post.author}</span>
                    <span>{post.createdAt}</span>
                    <div className="flex items-center gap-1">
                      <ThumbsUp className="w-4 h-4" />
                      <span>{post.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4" />
                      <span>{post.comments}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="border-[#D4B896] text-[#6B5642]"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? "default" : "outline"}
                size="sm"
                onClick={() => setCurrentPage(page)}
                className={
                  currentPage === page
                    ? "bg-[#8B6F47] text-white hover:bg-[#6B5842]"
                    : "border-[#D4B896] text-[#6B5642]"
                }
              >
                {page}
              </Button>
            ))}

            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="border-[#D4B896] text-[#6B5642]"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
