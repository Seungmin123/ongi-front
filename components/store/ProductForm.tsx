
import { useState } from "react";
import { ArrowLeft, Upload, Image as ImageIcon } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { storeCategories } from "./data";
import { toast } from "sonner";

interface ProductFormProps {
  onBack: () => void;
  onSubmit: (data: any) => void;
}

export function ProductForm({ onBack, onSubmit }: ProductFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    stock: "",
    image: null as File | null
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.category) {
      toast.error("필수 정보를 모두 입력해주세요.");
      return;
    }
    
    // Mock submission
    toast.success("상품이 등록되었습니다.");
    onSubmit(formData);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-xl font-bold text-[#4A3F2E]">상품 등록</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="space-y-4">
          <h3 className="font-bold text-[#4A3F2E]">기본 정보</h3>
          
          <div className="space-y-2">
            <Label htmlFor="name">상품명</Label>
            <Input 
              id="name" 
              placeholder="상품명을 입력하세요"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">판매가 (원)</Label>
              <Input 
                id="price" 
                type="number" 
                placeholder="0"
                value={formData.price}
                onChange={e => setFormData({...formData, price: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="stock">재고수량</Label>
              <Input 
                id="stock" 
                type="number" 
                placeholder="0"
                value={formData.stock}
                onChange={e => setFormData({...formData, stock: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>카테고리</Label>
            <Select onValueChange={val => setFormData({...formData, category: val})}>
              <SelectTrigger>
                <SelectValue placeholder="카테고리 선택" />
              </SelectTrigger>
              <SelectContent>
                {storeCategories.filter(c => c.id !== 'all').map(c => (
                  <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold text-[#4A3F2E]">상품 이미지</h3>
          <div className="border-2 border-dashed border-[#E8DCC4] rounded-xl p-8 text-center cursor-pointer hover:bg-[#FAF6F0] transition-colors">
            <div className="flex flex-col items-center gap-2 text-[#A0927D]">
              <div className="w-12 h-12 bg-[#FAF6F0] rounded-full flex items-center justify-center">
                <ImageIcon className="w-6 h-6" />
              </div>
              <p className="text-sm">클릭하여 이미지를 업로드하세요</p>
              <span className="text-xs opacity-70">JPG, PNG (최대 5MB)</span>
            </div>
            <input type="file" className="hidden" accept="image/*" />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold text-[#4A3F2E]">상세 설명</h3>
          <Textarea 
            placeholder="상품에 대한 상세한 설명을 입력하세요" 
            className="h-40 resize-none"
            value={formData.description}
            onChange={e => setFormData({...formData, description: e.target.value})}
          />
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-[#E8DCC4]">
          <Button type="button" variant="outline" onClick={onBack}>취소</Button>
          <Button type="submit" className="bg-[#8B6F47] hover:bg-[#6B5842] text-white">
            상품 등록하기
          </Button>
        </div>
      </form>
    </div>
  );
}
