import { Bookmark } from "lucide-react";
import { Recipe } from "../lib/api";
import { RecipeCard } from "./RecipeCard";

interface SavedRecipesListProps {
  recipes: Recipe[];
  onRecipeClick: (recipe: Recipe) => void;
}

export function SavedRecipesList({ recipes, onRecipeClick }: SavedRecipesListProps) {
  return (
    <div className="min-h-screen bg-[#FDFBF7] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-[#5D4E37]">저장한 레시피</h2>
          <p className="text-[#8B7355]">총 {recipes.length}개의 레시피</p>
        </div>

        {recipes.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {recipes.map((recipe) => (
              <div key={recipe.id} onClick={() => onRecipeClick(recipe)}>
                <RecipeCard recipe={recipe} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-[#F5EDE2] rounded-full flex items-center justify-center mx-auto mb-4">
              <Bookmark className="w-10 h-10 text-[#8B7355]" />
            </div>
            <p className="text-[#8B7355] mb-2">저장한 레시피가 없습니다</p>
            <p className="text-sm text-[#8B7355]">마음에 드는 레시피를 저장해보세요!</p>
          </div>
        )}
      </div>
    </div>
  );
}
