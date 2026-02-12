import { ArrowLeft, MessageCircle, ThumbsUp, User, Calendar } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";
import { useState } from "react";

interface CommunityPostDetailProps {
  postId: number;
  onNavigate: (page: string) => void;
}

// Mock data - in a real app this would come from an API
const getPost = (id: number) => ({
  id,
  title: "초보자도 쉽게! 김치찌개 황금 레시피",
  author: "요리왕김치",
  content: `
    안녕하세요! 오늘은 누구나 쉽게 만들 수 있는 김치찌개 레시피를 공유합니다.
    
    [재료]
    - 김치 1포기
    - 돼지고기 300g
    - 두부 1모
    - 대파 1대
    - 양파 1/2개
    
    [만드는 법]
    1. 김치와 돼지고기를 먹기 좋은 크기로 자릅니다.
    2. 냄비에 김치와 돼지고기를 넣고 볶아줍니다.
    3. 물을 붓고 끓입니다.
    4. 두부와 야채를 넣고 한소끔 더 끓여내면 완성!
    
    정말 쉽죠? 다들 맛있는 저녁 되세요!
  `,
  category: "korean",
  likes: 342,
  comments: 89,
  createdAt: "2024-01-14",
  commentsList: [
    { id: 1, author: "맛잇으면0칼로리", content: "정말 맛있어 보이네요! 오늘 저녁은 이거다!", createdAt: "2024-01-14" },
    { id: 2, author: "자취생", content: "간단해서 좋네요. 감사합니다.", createdAt: "2024-01-15" },
  ]
});

export function CommunityPostDetail({ postId, onNavigate }: CommunityPostDetailProps) {
  const post = getPost(postId);
  const [comment, setComment] = useState("");

  return (
    <div className="min-h-screen bg-white py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Button
          variant="ghost"
          onClick={() => onNavigate("community")}
          className="mb-6 text-[#6B5642] hover:text-[#4A3F2E] pl-0 hover:bg-transparent"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          목록으로 돌아가기
        </Button>

        <div className="mb-6">
          <Badge variant="outline" className="mb-3 border-[#D4B896] text-[#6B5642]">
            한식
          </Badge>
          <h1 className="text-3xl text-[#4A3F2E] font-bold mb-4">{post.title}</h1>
          
          <div className="flex items-center justify-between py-4 border-b border-[#E8DCC4]">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage />
                <AvatarFallback>{post.author[0]}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium text-[#4A3F2E]">{post.author}</p>
                <div className="flex items-center gap-2 text-xs text-[#8B7355]">
                  <span>{post.createdAt}</span>
                  <span>·</span>
                  <span>조회 1.2k</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="text-[#8B7355]">
                <ShareIcon className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-[#8B7355]">
                <BookmarkIcon className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        <div className="prose max-w-none text-[#4A3F2E] mb-12 whitespace-pre-line leading-relaxed">
          {post.content}
        </div>

        <div className="flex justify-center mb-12">
          <Button className="bg-[#FAF6F0] hover:bg-[#F5EDE2] text-[#8B6F47] border border-[#E8DCC4] gap-2 h-12 px-8 rounded-full">
            <ThumbsUp className="w-5 h-5" />
            좋아요 {post.likes}
          </Button>
        </div>

        <Separator className="bg-[#E8DCC4] mb-8" />

        <div className="mb-8">
          <h3 className="text-xl font-bold text-[#4A3F2E] mb-6 flex items-center gap-2">
            댓글 <span className="text-[#D97757]">{post.comments}</span>
          </h3>
          
          <div className="flex gap-4 mb-8">
            <Avatar className="w-10 h-10">
              <AvatarFallback>나</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <textarea
                className="w-full p-4 rounded-xl border border-[#E8DCC4] bg-[#FAF6F0] resize-none focus:outline-none focus:ring-1 focus:ring-[#8B6F47]"
                placeholder="댓글을 남겨보세요"
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
              <div className="flex justify-end mt-2">
                <Button 
                  className="bg-[#8B6F47] hover:bg-[#6B5842] text-white"
                  disabled={!comment.trim()}
                >
                  등록
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {post.commentsList.map((comment) => (
              <div key={comment.id} className="flex gap-4">
                <Avatar className="w-10 h-10">
                  <AvatarFallback>{comment.author[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-[#4A3F2E]">{comment.author}</span>
                    <span className="text-xs text-[#A39382]">{comment.createdAt}</span>
                  </div>
                  <p className="text-[#6B5642]">{comment.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ShareIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <polyline points="16 6 12 2 8 6" />
      <line x1="12" x2="12" y1="2" y2="15" />
    </svg>
  );
}

function BookmarkIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
    </svg>
  );
}
