import { useState } from "react";
import { Search, ArrowLeft } from "lucide-react";
import { Recipe } from "../lib/api";
import { RecipeCard } from "./RecipeCard";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface SearchPageProps {
  recipes: Recipe[];
  onRecipeClick: (recipe: Recipe) => void;
}

const popularSearches = ["김치찌개", "불고기", "된장찌개", "비빔밥", "제육볶음"];
const recentSearches = ["파스타", "카레", "피자"];

export function SearchPage({ recipes, onRecipeClick }: SearchPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setHasSearched(true);
  };

  const filteredRecipes = hasSearched
    ? recipes.filter((recipe) =>
        recipe.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : recipes.slice(0, 8);

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B7355]" />
              <Input
                type="text"
                placeholder="레시피를 검색해보세요..."
                className="pl-12 h-12 bg-[#F5EDE2] border-none focus:ring-2 focus:ring-[#8B7355] rounded-full"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                autoFocus
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!hasSearched || searchQuery === "" ? (
          <>
            {/* Popular Searches */}
            <div className="mb-8">
              <h3 className="mb-4 text-[#5D4E37]">인기 검색어</h3>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((search) => (
                  <Badge
                    key={search}
                    className="cursor-pointer bg-white border-[#E8DCC4] text-[#5D4E37] hover:bg-[#F5EDE2]"
                    onClick={() => handleSearch(search)}
                  >
                    {search}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Recent Searches */}
            <div className="mb-8">
              <h3 className="mb-4 text-[#5D4E37]">최근 검색어</h3>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((search) => (
                  <Badge
                    key={search}
                    variant="outline"
                    className="cursor-pointer border-[#E8DCC4] text-[#5D4E37] hover:bg-[#F5EDE2]"
                    onClick={() => handleSearch(search)}
                  >
                    {search}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Recommended Recipes */}
            <div>
              <h3 className="mb-6 text-[#5D4E37]">추천 레시피</h3>
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {filteredRecipes.map((recipe) => (
                  <div key={recipe.id} onClick={() => onRecipeClick(recipe)}>
                    <RecipeCard recipe={recipe} />
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Search Results */}
            <div className="mb-4">
              <p className="text-[#8B7355]">
                '{searchQuery}' 검색 결과 {filteredRecipes.length}개
              </p>
            </div>
            {filteredRecipes.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {filteredRecipes.map((recipe) => (
                  <div key={recipe.id} onClick={() => onRecipeClick(recipe)}>
                    <RecipeCard recipe={recipe} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-[#8B7355]">검색 결과가 없습니다.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}