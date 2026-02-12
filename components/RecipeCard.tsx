import { Clock, Users, ThumbsUp, MessageCircle, Bookmark } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Recipe } from "../lib/api";

interface RecipeCardProps {
  recipe: Recipe;
  onClick?: () => void;
}

export function RecipeCard({ recipe, onClick }: RecipeCardProps) {
  return (
    <Card 
      className="overflow-hidden cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 border-[#D4B896] bg-white"
      onClick={onClick}
    >
      <div className="relative aspect-[4/3] md:aspect-[4/3] overflow-hidden">
        <ImageWithFallback
          src={recipe.imageUrl}
          alt={recipe.title}
          className="w-full h-full object-cover"
        />
        <Badge className="absolute top-2 md:top-3 right-2 md:right-3 bg-white/90 text-[#4A3F2E] backdrop-blur-sm text-xs border-none">
          {recipe.difficulty}
        </Badge>
      </div>
      <CardContent className="p-3 md:p-4">
        <h3 className="mb-2 text-sm md:text-base line-clamp-1 text-[#4A3F2E]">{recipe.title}</h3>
        
        {/* 좌측: 시간과 인분, 우측: 별점 */}
        <div className="flex items-center justify-between text-[#6B5642]">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3 md:w-4 md:h-4" />
              <span className="text-xs md:text-sm">{recipe.cookTimeText}</span>
            </div>
            <span className="text-xs text-[#A0927D]">·</span>
            <div className="flex items-center gap-1">
              <Users className="w-3 h-3 md:w-4 md:h-4" />
              <span className="text-xs md:text-sm">{recipe.servings}인분</span>
            </div>
          </div>
        </div>
        
        {/* 좋아요와 댓글 수 */}
        <div className="flex items-center justify-between text-[#6B5642] mt-2">
          <div className="flex items-center gap-2">
            <ThumbsUp className="w-3 h-3 md:w-4 md:h-4" />
            <span className="text-xs md:text-sm">{recipe.likeCount || 0}</span>
          </div>
          <div className="flex items-center gap-2">
            <MessageCircle className="w-3 h-3 md:w-4 md:h-4" />
            <span className="text-xs md:text-sm">{recipe.commentsCount || 0}</span>
          </div>
          <div className="flex items-center gap-2">
            <Bookmark className="w-3 h-3 md:w-4 md:h-4" />
            <span className="text-xs md:text-sm">{recipe.bookmarkCount || 0}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}