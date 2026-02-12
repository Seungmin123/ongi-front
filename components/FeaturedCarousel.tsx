import { Clock, Users, Star } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "./ui/carousel";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState, useEffect } from "react";
import { Recipe } from "../lib/api";

interface FeaturedCarouselProps {
  recipes: Recipe[];
  onRecipeClick: (recipe: Recipe) => void;
}

export function FeaturedCarousel({ recipes, onRecipeClick }: FeaturedCarouselProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <div className="relative">
      <Carousel
        setApi={setApi}
        opts={{
          align: "center",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {recipes.map((recipe, index) => (
            <CarouselItem key={recipe.id}>
              <div
                className="relative h-[300px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl cursor-pointer"
                onClick={() => onRecipeClick(recipe)}
              >
                {/* Background Image with Overlay */}
                <div className="absolute inset-0">
                  <ImageWithFallback
                    src={recipe.imageUrl}
                    alt={recipe.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
                </div>

                {/* Content */}
                <div className="relative h-full flex flex-col justify-end p-6 md:p-12">
                  <div className="max-w-2xl">
                    <Badge className="mb-3 md:mb-4 bg-gradient-to-r from-[#FF9F4A] to-[#FF7E29] hover:from-[#FF8F3A] hover:to-[#FF6E19] text-white border-none shadow-lg">
                      오늘의 추천 #{index + 1}
                    </Badge>

                    <h2 className="text-white mb-3 md:mb-4 text-2xl md:text-5xl">
                      {recipe.title}
                    </h2>

                    <div className="flex flex-wrap items-center gap-3 md:gap-6 text-white/90 mb-4 md:mb-6 text-sm md:text-base">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 md:w-5 md:h-5" />
                        <span>{recipe.cookTimeText}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 md:w-5 md:h-5" />
                        <span>{recipe.servings}인분</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 md:w-5 md:h-5 fill-[#FFD700] text-[#FFD700]" />
                        <span>{recipe.rating || 0}</span>
                      </div>
                      <Badge
                        variant="outline"
                        className="border-white/30 text-white text-xs md:text-sm bg-white/10 backdrop-blur-sm"
                      >
                        {recipe.difficulty}
                      </Badge>
                    </div>

                    <Button className="bg-[#D97757] hover:bg-[#C5654A] text-white shadow-lg">
                      레시피 보기
                    </Button>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious className="left-2 md:left-4 w-10 h-10 md:w-12 md:h-12 bg-white/90 hover:bg-white border-none shadow-lg" />
        <CarouselNext className="right-2 md:right-4 w-10 h-10 md:w-12 md:h-12 bg-white/90 hover:bg-white border-none shadow-lg" />
      </Carousel>

      {/* Dots Indicator */}
      <div className="flex justify-center gap-2 mt-4 md:mt-6">
        {recipes.map((_, index) => (
          <button
            key={index}
            onClick={() => api?.scrollTo(index)}
            className={`transition-all rounded-full ${
              index === current
                ? "w-6 md:w-8 h-2 bg-[#8B6F47]"
                : "w-2 h-2 bg-[#D4B896] hover:bg-[#C6A574]"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}