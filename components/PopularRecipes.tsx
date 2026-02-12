import { TrendingUp } from "lucide-react";
import { RecipeCard } from "./RecipeCard";
import { Recipe } from "../lib/api";

interface PopularRecipesProps {
  recipes: Recipe[];
  onRecipeClick?: (recipe: Recipe) => void;
}

export function PopularRecipes({ recipes, onRecipeClick }: PopularRecipesProps) {
  const popularRecipes = [...recipes].sort((a, b) => (b.rating || 0) - (a.rating || 0));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center gap-3 mb-8">
        <TrendingUp className="w-8 h-8 text-[#8B6F47]" />
        <div>
          <h2 className="text-[#4A3F2E]">인기 레시피</h2>
          <p className="text-[#6B5642]">가장 사랑받는 레시피를 만나보세요</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {popularRecipes.map((recipe, index) => (
          <div
            key={recipe.id}
            className="relative cursor-pointer"
            onClick={() => onRecipeClick?.(recipe)}
          >
            {index < 3 && (
              <div className="absolute -top-2 -left-2 z-[5] w-10 h-10 bg-gradient-to-br from-[#C6A574] to-[#8B6F47] rounded-full flex items-center justify-center text-white shadow-lg">
                {index + 1}
              </div>
            )}
            <RecipeCard recipe={recipe} />
          </div>
        ))}
      </div>
    </div>
  );
}