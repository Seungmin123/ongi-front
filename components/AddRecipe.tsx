import { useState } from "react";
import { Plus, Upload, X, ImagePlus, Search, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";

interface RecipeStep {
  id: number;
  description: string;
  image: string;
}

interface Ingredient {
  id: number;
  name: string;
  amount: string;
}

const MOCK_INGREDIENTS = [
  "김치", "돼지고기", "두부", "대파", "양파", "고춧가루", 
  "간장", "다진마늘", "소금", "후추", "참기름", "설탕",
  "감자", "애호박", "청양고추", "된장", "고추장", "식용유",
  "스팸", "계란", "밥", "참치", "김", "소고기", "무",
  "콩나물", "어묵", "떡", "라면", "치즈", "우유", "버터"
];

export function AddRecipe() {
  const [steps, setSteps] = useState<RecipeStep[]>([
    { id: 1, description: "", image: "" },
  ]);
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [ingredientSearch, setIngredientSearch] = useState("");
  const [ingredientAmount, setIngredientAmount] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const addStep = () => {
    const newStep: RecipeStep = {
      id: steps.length + 1,
      description: "",
      image: "",
    };
    setSteps([...steps, newStep]);
  };

  const removeStep = (id: number) => {
    if (steps.length > 1) {
      setSteps(steps.filter((step) => step.id !== id));
    }
  };

  const updateStep = (id: number, field: "description" | "image", value: string) => {
    setSteps(
      steps.map((step) =>
        step.id === id ? { ...step, [field]: value } : step
      )
    );
  };

  const handleAddIngredient = () => {
    if (ingredientSearch.trim() && ingredientAmount.trim()) {
      setIngredients([
        ...ingredients,
        {
          id: Date.now(),
          name: ingredientSearch.trim(),
          amount: ingredientAmount.trim(),
        },
      ]);
      setIngredientSearch("");
      setIngredientAmount("");
      setShowSuggestions(false);
    }
  };

  const removeIngredient = (id: number) => {
    setIngredients(ingredients.filter((ing) => ing.id !== id));
  };

  const filteredIngredients = MOCK_INGREDIENTS.filter(ing => 
    ing.includes(ingredientSearch) && 
    !ingredients.some(existing => existing.name === ing)
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-[#FDFBF7] min-h-screen">
      <div className="flex items-center gap-3 mb-8">
        <Plus className="w-8 h-8 text-[#8B7355]" />
        <div>
          <h2 className="text-[#5D4E37]">레시피 등록하기</h2>
          <p className="text-[#8B7355]">
            나만의 특별한 레시피를 공유해보세요
          </p>
        </div>
      </div>

      <Card className="mb-6 border-[#E8DCC4]">
        <CardHeader>
          <CardTitle className="text-[#5D4E37]">기본 정보</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-[#5D4E37]">레시피 이름</Label>
            <Input
              id="title"
              placeholder="예) 엄마표 김치찌개"
              className="bg-[#F5EDE2] border-[#E8DCC4]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-[#5D4E37]">레시피 소개</Label>
            <Textarea
              id="description"
              placeholder="이 레시피에 대해 간단히 설명해주세요. (예: 주말 점심 메뉴로 딱 좋은 얼큰한 김치찌개입니다)"
              className="bg-[#F5EDE2] border-[#E8DCC4]"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category" className="text-[#5D4E37]">카테고리</Label>
              <Select>
                <SelectTrigger className="bg-[#F5EDE2] border-[#E8DCC4]">
                  <SelectValue placeholder="카테고리 선택" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="korean">한식</SelectItem>
                  <SelectItem value="western">양식</SelectItem>
                  <SelectItem value="japanese">일식</SelectItem>
                  <SelectItem value="chinese">중식</SelectItem>
                  <SelectItem value="dessert">
                    디저트
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="difficulty" className="text-[#5D4E37]">난이도</Label>
              <Select>
                <SelectTrigger className="bg-[#F5EDE2] border-[#E8DCC4]">
                  <SelectValue placeholder="난이도 선택" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">초급</SelectItem>
                  <SelectItem value="intermediate">
                    중급
                  </SelectItem>
                  <SelectItem value="advanced">고급</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="cookTime" className="text-[#5D4E37]">조리 시간</Label>
              <Input id="cookTime" placeholder="예) 30분" className="bg-[#F5EDE2] border-[#E8DCC4]" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="servings" className="text-[#5D4E37]">인분</Label>
              <Input
                id="servings"
                type="number"
                placeholder="예) 2"
                className="bg-[#F5EDE2] border-[#E8DCC4]"
              />
            </div>
          </div>

          {/* 재료 섹션 수정 */}
          <div className="space-y-4">
            <Label className="text-[#5D4E37]">재료</Label>
            
            <div className="bg-[#F5EDE2] rounded-lg p-4 space-y-4 border border-[#E8DCC4]">
              <div className="flex gap-2 relative">
                <div className="flex-1 relative">
                  <Input 
                    placeholder="재료 검색 (예: 김치)" 
                    value={ingredientSearch}
                    onChange={(e) => {
                      setIngredientSearch(e.target.value);
                      setShowSuggestions(true);
                    }}
                    onFocus={() => setShowSuggestions(true)}
                    className="bg-white border-[#E8DCC4]"
                  />
                  {showSuggestions && ingredientSearch && filteredIngredients.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-[#E8DCC4] rounded-md shadow-lg max-h-40 overflow-y-auto">
                      {filteredIngredients.map((ing) => (
                        <div
                          key={ing}
                          className="px-3 py-2 hover:bg-[#FAF6F0] cursor-pointer text-sm"
                          onClick={() => {
                            setIngredientSearch(ing);
                            setShowSuggestions(false);
                          }}
                        >
                          {ing}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <Input 
                  placeholder="양 (예: 1포기)" 
                  value={ingredientAmount}
                  onChange={(e) => setIngredientAmount(e.target.value)}
                  className="w-1/3 bg-white border-[#E8DCC4]"
                />
                <Button 
                  type="button" 
                  onClick={handleAddIngredient}
                  className="bg-[#8B7355] hover:bg-[#6B5842] text-white"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>

              {ingredients.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                  {ingredients.map((ing) => (
                    <div key={ing.id} className="flex items-center justify-between bg-white px-3 py-2 rounded-md border border-[#E8DCC4]">
                      <span className="text-[#5D4E37] font-medium">{ing.name} <span className="text-[#8B7355] font-normal">{ing.amount}</span></span>
                      <button 
                        onClick={() => removeIngredient(ing.id)}
                        className="text-[#A39382] hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="mainImage" className="text-[#5D4E37]">대표 사진</Label>
            <div className="border-2 border-dashed border-[#E8DCC4] rounded-lg p-8 text-center hover:border-[#8B7355] transition-colors cursor-pointer bg-[#F5EDE2]">
              <Upload className="w-12 h-12 mx-auto mb-4 text-[#8B7355]" />
              <p className="text-[#5D4E37]">
                클릭하여 사진 업로드
              </p>
              <p className="text-sm text-[#8B7355] mt-2">
                JPG, PNG (최대 5MB)
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cooking Steps */}
      <Card className="border-[#E8DCC4]">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-[#5D4E37]">조리 과정</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className="border border-[#E8DCC4] rounded-lg p-6 relative bg-[#F5EDE2]"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#8B7355] text-[#F5EDE2] rounded-full flex items-center justify-center">
                    {index + 1}
                  </div>
                  <h3 className="text-lg text-[#5D4E37]">Step {index + 1}</h3>
                </div>
                {steps.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeStep(step.id)}
                    className="text-red-500 hover:text-red-600 hover:bg-red-50"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                )}
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor={`step-description-${step.id}`} className="text-[#5D4E37]">
                    조리 방법
                  </Label>
                  <Textarea
                    id={`step-description-${step.id}`}
                    placeholder="이 단계의 조리 방법을 자세히 설명해주세요"
                    rows={4}
                    value={step.description}
                    onChange={(e) =>
                      updateStep(step.id, "description", e.target.value)
                    }
                    className="bg-white border-[#E8DCC4]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`step-image-${step.id}`} className="text-[#5D4E37]">
                    단계별 사진
                  </Label>
                  <div className="border-2 border-dashed border-[#E8DCC4] rounded-lg p-6 text-center hover:border-[#8B7355] transition-colors cursor-pointer bg-white">
                    <ImagePlus className="w-8 h-8 mx-auto mb-2 text-[#8B7355]" />
                    <p className="text-sm text-[#5D4E37]">
                      이 단계의 사진을 업로드하세요
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Step Add Button - Moved to bottom */}
          <Button
            type="button"
            onClick={addStep}
            className="w-full bg-[#8B7355] hover:bg-[#6B5842] text-[#F5EDE2] py-6 text-lg"
          >
            <Plus className="w-6 h-6 mr-2" />
            다음 단계 추가하기
          </Button>
        </CardContent>
      </Card>

      <div className="flex gap-3 justify-end mt-6">
        <Button variant="outline" className="border-[#E8DCC4] text-[#8B7355]">취소</Button>
        <Button className="bg-[#8B7355] hover:bg-[#6B5842] text-[#F5EDE2]">
          레시피 등록
        </Button>
      </div>
    </div>
  );
}
