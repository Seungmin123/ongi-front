
import { Trash2, Minus, Plus, ChevronRight } from "lucide-react";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { CartItem } from "./data";

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemoveItem: (id: number) => void;
  onCheckout: () => void;
  onContinueShopping: () => void;
}

export function Cart({ items, onUpdateQuantity, onRemoveItem, onCheckout, onContinueShopping }: CartProps) {
  const totalAmount = items.reduce((sum, item) => {
    const price = item.discount 
      ? Math.round(item.price * (1 - item.discount / 100)) 
      : item.price;
    return sum + price * item.quantity;
  }, 0);

  const shippingFee = totalAmount > 50000 ? 0 : 3000;

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="w-24 h-24 bg-[#FAF6F0] rounded-full flex items-center justify-center mx-auto mb-6">
          <Trash2 className="w-10 h-10 text-[#A0927D]" />
        </div>
        <h2 className="text-2xl font-bold text-[#4A3F2E] mb-2">장바구니가 비어있습니다</h2>
        <p className="text-[#6B5642] mb-8">맛있는 식재료와 편리한 주방용품을 담아보세요!</p>
        <Button onClick={onContinueShopping} className="bg-[#8B6F47] hover:bg-[#6B5842] text-white px-8 py-2 h-auto">
          쇼핑하러 가기
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-[#4A3F2E] mb-8">장바구니 ({items.length})</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items List */}
        <div className="flex-1">
          <div className="border-t border-[#E8DCC4]">
            {items.map((item) => {
              const finalPrice = item.discount 
                ? Math.round(item.price * (1 - item.discount / 100)) 
                : item.price;
                
              return (
                <div key={item.id} className="py-6 border-b border-[#E8DCC4] flex gap-4 md:gap-6">
                  <div className="w-24 h-24 md:w-32 md:h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-medium text-[#4A3F2E] text-lg mb-1">{item.name}</h3>
                        <button 
                          onClick={() => onRemoveItem(item.id)}
                          className="text-[#A0927D] hover:text-red-500"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      <p className="text-sm text-[#A0927D] mb-2">
                        {item.price.toLocaleString()}원
                        {item.discount && <span className="text-red-500 ml-1">({item.discount}% 할인)</span>}
                      </p>
                    </div>

                    <div className="flex justify-between items-end">
                      <div className="flex items-center gap-3 bg-[#FAF6F0] rounded-lg p-1 border border-[#E8DCC4]">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-md transition-colors"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-3 h-3 text-[#6B5642]" />
                        </button>
                        <span className="w-8 text-center font-medium text-[#4A3F2E]">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-md transition-colors"
                        >
                          <Plus className="w-3 h-3 text-[#6B5642]" />
                        </button>
                      </div>
                      <span className="font-bold text-lg text-[#4A3F2E]">
                        {(finalPrice * item.quantity).toLocaleString()}원
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:w-[380px]">
          <div className="bg-[#FAF6F0] p-6 rounded-2xl sticky top-24">
            <h3 className="text-lg font-bold text-[#4A3F2E] mb-4">결제 예상 금액</h3>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-[#6B5642]">
                <span>총 상품 금액</span>
                <span>{totalAmount.toLocaleString()}원</span>
              </div>
              <div className="flex justify-between text-[#6B5642]">
                <span>배송비</span>
                <span>{shippingFee === 0 ? "무료" : `+${shippingFee.toLocaleString()}원`}</span>
              </div>
              {shippingFee > 0 && (
                <p className="text-xs text-[#A0927D] text-right">
                  50,000원 이상 구매 시 무료배송
                </p>
              )}
            </div>
            
            <div className="border-t border-[#E8DCC4] pt-4 mb-6">
              <div className="flex justify-between items-center font-bold text-xl text-[#D97757]">
                <span>총 결제 금액</span>
                <span>{(totalAmount + shippingFee).toLocaleString()}원</span>
              </div>
            </div>

            <Button 
              className="w-full h-12 bg-[#8B6F47] hover:bg-[#6B5842] text-white text-lg font-medium"
              onClick={onCheckout}
            >
              구매하기 ({items.length})
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
