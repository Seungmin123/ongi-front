import { Heart, BookmarkCheck } from "lucide-react";
import { RecipeCard } from "./RecipeCard";
import { Recipe } from "../lib/api";

interface MyRecipesProps {
  savedRecipes: Recipe[];
}

export function MyRecipes({ savedRecipes }: MyRecipesProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center gap-3 mb-8">
        <BookmarkCheck className="w-8 h-8 text-orange-500" />
        <div>
          <h2>나만의 레시피</h2>
          <p className="text-gray-600">저장한 레시피 {savedRecipes.length}개</p>
        </div>
      </div>

      {savedRecipes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {savedRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-lg border-2 border-dashed">
          <Heart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="mb-2 text-gray-600">저장된 레시피가 없습니다</h3>
          <p className="text-gray-500">마음에 드는 레시피를 저장해보세요!</p>
        </div>
      )}
    </div>
  );
}
