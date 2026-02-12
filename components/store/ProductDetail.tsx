
import { useState } from "react";
import { ArrowLeft, Minus, Plus, ShoppingCart, Star, Heart } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Product } from "./data";
import { toast } from "sonner";

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onBuyNow: (product: Product, quantity: number) => void;
}

export function ProductDetail({ product, onClose, onAddToCart, onBuyNow }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);

  const increaseQuantity = () => setQuantity(prev => prev + 1);
  const decreaseQuantity = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  const finalPrice = product.discount 
    ? Math.round(product.price * (1 - product.discount / 100)) 
    : product.price;

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    toast.success(`${product.name}이(가) 장바구니에 담겼습니다.`);
  };

  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Button variant="ghost" className="mb-4 pl-0 hover:bg-transparent text-[#6B5642]" onClick={onClose}>
          <ArrowLeft className="w-5 h-5 mr-2" />
          스토어로 돌아가기
        </Button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Section */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100 border border-[#E8DCC4]">
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Info Section */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline" className="border-[#8B6F47] text-[#8B6F47]">
                {product.category === 'fresh' ? '신선식품' : 
                 product.category === 'sauce' ? '양념/오일' :
                 product.category === 'kitchenware' ? '주방용품' : '기타'}
              </Badge>
              {product.isBest && <Badge className="bg-[#D97757] text-white hover:bg-[#D97757]">BEST</Badge>}
              {product.isNew && <Badge className="bg-[#8B7355] text-white hover:bg-[#8B7355]">NEW</Badge>}
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-[#4A3F2E] mb-2">{product.name}</h1>
            
            <div className="flex items-center gap-1 mb-6">
              <Star className="w-4 h-4 fill-[#FEE500] text-[#FEE500]" />
              <span className="font-medium text-[#4A3F2E]">{product.rating}</span>
              <span className="text-[#A0927D] underline cursor-pointer ml-1">리뷰 {product.reviewCount}개 보기</span>
            </div>

            <div className="text-3xl font-bold text-[#4A3F2E] mb-6">
              {product.discount ? (
                <div className="flex items-end gap-2">
                  <span className="text-[#D97757]">{finalPrice.toLocaleString()}원</span>
                  <span className="text-lg text-[#A0927D] line-through font-normal mb-1">
                    {product.price.toLocaleString()}원
                  </span>
                  <Badge className="mb-2 bg-red-100 text-red-600 hover:bg-red-100 border-none">
                    {product.discount}% 쿠폰가
                  </Badge>
                </div>
              ) : (
                <span>{product.price.toLocaleString()}원</span>
              )}
            </div>

            <div className="border-t border-b border-[#E8DCC4] py-6 mb-6">
              <p className="text-[#6B5642] leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center justify-between mb-8 p-4 bg-[#FAF6F0] rounded-xl">
              <span className="font-medium text-[#4A3F2E]">수량 선택</span>
              <div className="flex items-center gap-3 bg-white rounded-lg p-1 border border-[#E8DCC4]">
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={decreaseQuantity}>
                  <Minus className="w-3 h-3" />
                </Button>
                <span className="w-8 text-center font-medium">{quantity}</span>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={increaseQuantity}>
                  <Plus className="w-3 h-3" />
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between font-bold text-lg mb-6">
              <span>총 상품 금액</span>
              <span className="text-[#D97757]">{(finalPrice * quantity).toLocaleString()}원</span>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 mt-auto">
              <Button 
                variant="outline" 
                className="flex-1 py-6 border-[#8B6F47] text-[#8B6F47] hover:bg-[#FAF6F0]"
                onClick={() => {}} // Add to wishlist logic
              >
                <Heart className="w-5 h-5 mr-2" />
                찜하기
              </Button>
              <Button 
                variant="outline" 
                className="flex-1 py-6 border-[#8B6F47] text-[#8B6F47] hover:bg-[#FAF6F0]"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                장바구니
              </Button>
              <Button 
                className="flex-[2] py-6 bg-[#8B6F47] hover:bg-[#6B5842] text-white"
                onClick={() => onBuyNow(product, quantity)}
              >
                바로 구매하기
              </Button>
            </div>
          </div>
        </div>
        
        {/* Detailed Info Tabs - Mockup */}
        <div className="mt-16 border-t border-[#E8DCC4] pt-8">
          <div className="flex gap-8 border-b border-[#E8DCC4] mb-8">
            <button className="pb-4 border-b-2 border-[#4A3F2E] font-bold text-[#4A3F2E]">상세정보</button>
            <button className="pb-4 text-[#A0927D]">리뷰 ({product.reviewCount})</button>
            <button className="pb-4 text-[#A0927D]">Q&A</button>
            <button className="pb-4 text-[#A0927D]">배송/환불</button>
          </div>
          <div className="min-h-[400px] flex items-center justify-center bg-[#FAF6F0] rounded-xl text-[#A0927D]">
            상세 정보 이미지가 들어갈 영역입니다.
          </div>
        </div>
      </div>
    </div>
  );
}
