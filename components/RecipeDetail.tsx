import { useState, useRef, useEffect } from "react";
import { Clock, Users, ChevronLeft, ChevronRight, X, Bookmark, Send, ShoppingCart, ThumbsUp, MessageCircle, Loader2 } from "lucide-react";
import { RecipeCard } from "./RecipeCard";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useMobile } from "./ui/use-mobile";
import { Textarea } from "./ui/textarea";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";
import { recipeApi, Recipe, RecipeDetail as RecipeDetailType } from "../lib/api";
import { toast } from "sonner";

interface RecipeDetailProps {
  recipe: Recipe;
  onClose: () => void;
  relatedRecipes?: Recipe[];
}

export function RecipeDetail({ recipe, onClose, relatedRecipes = [] }: RecipeDetailProps) {
  const [detail, setDetail] = useState<RecipeDetailType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [currentCommentPage, setCurrentCommentPage] = useState(1);
  const [commentText, setCommentText] = useState("");
  const [isSaved, setIsSaved] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(recipe.likeCount || 0);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);

  const isMobile = useMobile();
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const isDragging = useRef(false);

  useEffect(() => {
    const fetchDetail = async () => {
      setIsLoading(true);
      try {
        const res = await recipeApi.getById(recipe.id);
        setDetail(res.detail);
        setIsLiked(res.likedByMe);
        setIsSaved(res.savedByMe);
        setLikeCount(res.detail.likeCount);
      } catch (error: any) {
        console.error("Failed to fetch recipe detail:", error);
        // 상세 페이지 로딩 실패가 세션을 종료시키지 않도록 방어 (이미 인터셉터에서 401 처리됨)
      } finally {
        setIsLoading(false);
      }
    };
    fetchDetail();
  }, [recipe.id]);

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center bg-[#FDFBF7]">
        <Loader2 className="w-10 h-10 text-[#8B7355] animate-spin" />
      </div>
    );
  }

  if (!detail) return null;

  const mockComments: any[] = []; // TODO: API 연동 필요
  const steps = detail.recipeSteps.items;
  const ingredients = detail.ingredients.items;

  const commentsPerPage = 3;
  const totalCommentPages = Math.ceil(mockComments.length / commentsPerPage);
  const startCommentIndex = (currentCommentPage - 1) * commentsPerPage;
  const displayedComments = mockComments.slice(startCommentIndex, startCommentIndex + commentsPerPage);

  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    isDragging.current = false;
    if ('touches' in e) {
      touchStartX.current = e.touches[0].clientX;
    } else {
      touchStartX.current = e.clientX;
    }
  };

  const handleTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    isDragging.current = true;
    if ('touches' in e) {
      touchEndX.current = e.touches[0].clientX;
    } else if (e.buttons === 1) {
      touchEndX.current = e.clientX;
    }
  };

  const handleTouchEnd = () => {
    if (isDragging.current) {
      const diff = touchStartX.current - touchEndX.current;
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          setCurrentStep((prev) => Math.min(steps.length - 1, prev + 1));
        } else {
          setCurrentStep((prev) => Math.max(0, prev - 1));
        }
      }
    }
    isDragging.current = false;
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim()) {
      setCommentText("");
      setReplyingTo(null);
    }
  };

  const handleLikeToggle = async () => {
    // TODO: 백엔드 API 연동 필요
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  return (
    <div className="h-full flex flex-col bg-[#FDFBF7]">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-[#E8DCC4] bg-white flex-shrink-0 sticky top-0 z-10">
        <h2 className="text-lg text-[#5D4E37] md:hidden">레시피 상세</h2>
        <div className="flex items-center gap-2 ml-auto">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setIsSaved(!isSaved)}
          >
            <Bookmark 
              className={`w-6 h-6 transition-colors ${isSaved ? "fill-[#8B7355] text-[#8B7355]" : "text-[#8B7355]"}`} 
            />
          </Button>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-6 h-6 text-[#8B7355]" />
          </Button>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-6">
          {/* Recipe Image */}
          <div className="relative rounded-2xl overflow-hidden mb-6 shadow-lg bg-[#FAF6F0] flex items-center justify-center min-h-[300px] max-h-[500px]">
            <ImageWithFallback
              src={detail.recipeImageUrl}
              alt={detail.title}
              className="w-full h-full max-h-[500px] object-contain"
            />
          </div>

          {/* Recipe Info */}
          <div className="mb-6">
            <h1 className="text-3xl mb-4 text-[#5D4E37] font-bold">{detail.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-[#8B7355]">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span className="text-sm">{detail.cookTimeText}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span className="text-sm">{detail.servings}인분</span>
              </div>
              <Badge className="bg-[#8B7355] text-[#F5EDE2] hover:bg-[#6B5842]">{detail.difficulty}</Badge>
            </div>
          </div>

          {/* Ingredients */}
          <div className="mb-8 bg-white rounded-xl p-6 border border-[#E8DCC4]">
            <h3 className="mb-4 text-xl font-bold text-[#5D4E37]">재료</h3>
            <ul className="space-y-3">
              {ingredients.map((ingredient, index) => (
                <li key={index} className="flex items-center justify-between text-[#5D4E37] group">
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#8B7355]" />
                    <span>{ingredient.name} {ingredient.quantity}{ingredient.unit}</span>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-[#8B7355] hover:text-[#5D4E37] hover:bg-[#F5EDE2]"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    <span className="text-xs">구매</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Cooking Steps */}
          <Tabs defaultValue="all-steps" className="mb-8">
            <TabsList className="w-full bg-[#F5EDE2] p-1 h-auto">
              <TabsTrigger value="all-steps" className="flex-1 py-2 data-[state=active]:bg-[#8B7355] data-[state=active]:text-[#F5EDE2]">
                전체 보기
              </TabsTrigger>
              <TabsTrigger value="step-by-step" className="flex-1 py-2 data-[state=active]:bg-[#8B7355] data-[state=active]:text-[#F5EDE2]">
                단계별 보기
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all-steps" className="mt-6">
              <h3 className="mb-4 text-xl font-bold text-[#5D4E37]">조리 과정</h3>
              <div className="space-y-6">
                {steps.map((step, index) => (
                  <div key={step.stepId} className="bg-white rounded-xl p-4 border border-[#E8DCC4]">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex-shrink-0 w-8 h-8 bg-[#8B7355] text-[#F5EDE2] rounded-full flex items-center justify-center text-sm font-bold">
                        {step.stepOrder}
                      </div>
                      <p className="text-[#5D4E37] font-medium">{step.description}</p>
                    </div>
                    {step.imageUrl && (
                      <div className="bg-[#FAF6F0] rounded-lg overflow-hidden flex items-center justify-center min-h-[200px]">
                        <ImageWithFallback
                          src={step.imageUrl}
                          alt={`Step ${step.stepOrder}`}
                          className="w-full h-auto max-h-[400px] object-contain"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="step-by-step" className="mt-6">
              <div className="relative">
                <div className="text-center mb-4">
                  <Badge variant="outline" className="mb-2 border-[#8B7355] text-[#8B7355]">
                    Step {currentStep + 1} / {steps.length}
                  </Badge>
                </div>

                <div className="relative overflow-hidden">
                  <div 
                    className="cursor-grab active:cursor-grabbing select-none"
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                    onMouseDown={handleTouchStart}
                    onMouseMove={handleTouchMove}
                    onMouseUp={handleTouchEnd}
                  >
                    <div 
                      className="flex transition-transform duration-300 ease-out"
                      style={{ transform: `translateX(-${currentStep * 100}%)` }}
                    >
                      {steps.map((step, index) => (
                        <div key={step.stepId} className="w-full flex-shrink-0 px-1">
                          <div className="bg-white rounded-xl p-4 border border-[#E8DCC4]">
                            {step.imageUrl && (
                              <div className="w-full h-64 bg-[#FAF6F0] rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                                <ImageWithFallback
                                  src={step.imageUrl}
                                  alt={`Step ${step.stepOrder}`}
                                  className="max-w-full max-h-full object-contain pointer-events-none"
                                />
                              </div>
                            )}
                            <p className="text-center text-[#5D4E37] text-lg font-medium leading-relaxed">{step.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center mt-6">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
                    disabled={currentStep === 0}
                    className="border-[#E8DCC4] text-[#8B7355]"
                  >
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    이전
                  </Button>
                  <div className="flex gap-1">
                    {steps.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentStep(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === currentStep ? "w-6 bg-[#8B7355]" : "bg-[#E8DCC4]"
                        }`}
                      />
                    ))}
                  </div>
                  <Button
                    size="sm"
                    onClick={() => setCurrentStep((prev) => Math.min(steps.length - 1, prev + 1))}
                    disabled={currentStep === steps.length - 1}
                    className="bg-[#8B7355] hover:bg-[#6B5842] text-[#F5EDE2]"
                  >
                    다음
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* Comments Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-[#5D4E37]">댓글 ({mockComments.length})</h3>
              <Button 
                variant={isLiked ? "default" : "outline"}
                className={`gap-2 ${isLiked ? "bg-[#D97757] hover:bg-[#C5654A] text-white" : "border-[#D97757] text-[#D97757] hover:bg-[#FFF5F0]"}`}
                onClick={handleLikeToggle}
              >
                <ThumbsUp className={`w-4 h-4 ${isLiked ? "fill-white" : ""}`} />
                <span>{likeCount}</span>
              </Button>
            </div>
            
            {/* Comments List */}
            <div className="space-y-6 mb-6">
              {displayedComments.map((comment) => (
                <div key={comment.id} className="space-y-3">
                  <div className="bg-white rounded-xl p-4 border border-[#E8DCC4]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-[#5D4E37]">{comment.author}</span>
                      <span className="text-xs text-[#A39382]">{comment.createdAt}</span>
                    </div>
                    <p className="text-[#5D4E37] mb-3">{comment.content}</p>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-auto p-0 text-[#8B7355] hover:text-[#5D4E37] hover:bg-transparent"
                      onClick={() => {
                        setReplyingTo(comment.author);
                        const textarea = document.querySelector('textarea');
                        if (textarea) textarea.focus();
                      }}
                    >
                      답글 달기
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Comment Input */}
            <form onSubmit={handleCommentSubmit} className="bg-white rounded-xl p-4 border border-[#E8DCC4]">
              {replyingTo && (
                <div className="flex items-center justify-between mb-2 text-sm text-[#8B7355] bg-[#FAF6F0] px-3 py-1 rounded-md">
                  <span>@{replyingTo}님에게 답글 작성 중</span>
                  <button type="button" onClick={() => setReplyingTo(null)} className="hover:text-[#5D4E37]">
                    <X className="w-3 h-3" />
                  </button>
                </div>
              )}
              <Textarea
                placeholder={replyingTo ? "답글을 입력하세요..." : "댓글을 입력하세요..."}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="mb-3 bg-[#FAF6F0] border-[#D4B896] resize-none"
                rows={3}
              />
              <div className="flex justify-end">
                <Button
                  type="submit"
                  size="sm"
                  className="bg-[#8B6F47] hover:bg-[#6B5842] text-[#F5EDE2]"
                >
                  <Send className="w-4 h-4 mr-2" />
                  {replyingTo ? "답글 작성" : "댓글 작성"}
                </Button>
              </div>
            </form>
          </div>

          {/* Related Recipes */}
          <div className="mt-12 pt-8 border-t border-[#E8DCC4]">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-[#5D4E37]">연관 레시피</h3>
              <Button variant="ghost" className="text-[#8B7355] hover:text-[#5D4E37]">
                더보기 <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
            
            {relatedRecipes.length > 0 ? (
              <Carousel className="w-full">
                <CarouselContent>
                  {relatedRecipes.map((item) => (
                    <CarouselItem key={item.id} className="basis-1/2 md:basis-1/3 lg:basis-1/4">
                      <div className="cursor-pointer">
                        <div className="aspect-square rounded-xl overflow-hidden mb-2">
                          <ImageWithFallback src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                        </div>
                        <p className="font-medium text-[#5D4E37] truncate">{item.title}</p>
                        <p className="text-xs text-[#8B7355]">{item.cookTimeText} · {item.difficulty}</p>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <div className="hidden md:block">
                  <CarouselPrevious />
                  <CarouselNext />
                </div>
              </Carousel>
            ) : (
              <p className="text-center text-[#A39382] py-8">연관된 레시피가 없습니다.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
