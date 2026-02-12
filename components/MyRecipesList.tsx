import { Plus } from "lucide-react";
import { Recipe } from "../lib/api";
import { RecipeCard } from "./RecipeCard";
import { Button } from "./ui/button";

interface MyRecipesListProps {
  recipes: Recipe[];
  onRecipeClick: (recipe: Recipe) => void;
  onAddRecipe?: () => void;
}

export function MyRecipesList({ recipes, onRecipeClick, onAddRecipe }: MyRecipesListProps) {
  return (
    <div className="min-h-screen bg-[#FDFBF7] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-[#5D4E37]">내가 작성한 레시피</h2>
            <p className="text-[#8B7355]">총 {recipes.length}개의 레시피</p>
          </div>
          {onAddRecipe && (
            <Button
              onClick={onAddRecipe}
              className="bg-[#8B7355] hover:bg-[#6B5842] text-[#F5EDE2]"
            >
              <Plus className="w-4 h-4 mr-2" />
              새 레시피 작성
            </Button>
          )}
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
              <Plus className="w-10 h-10 text-[#8B7355]" />
            </div>
            <p className="text-[#8B7355] mb-6">작성한 레시피가 없습니다</p>
            {onAddRecipe && (
              <Button
                onClick={onAddRecipe}
                className="bg-[#8B7355] hover:bg-[#6B5842] text-[#F5EDE2]"
              >
                첫 레시피 작성하기
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}