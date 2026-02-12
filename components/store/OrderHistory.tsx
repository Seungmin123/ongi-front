
import { ShoppingBag, ChevronRight } from "lucide-react";
import { Order } from "./data";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

interface OrderHistoryProps {
  orders: Order[];
  onContinueShopping: () => void;
}

export function OrderHistory({ orders, onContinueShopping }: OrderHistoryProps) {
  if (orders.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="w-24 h-24 bg-[#FAF6F0] rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="w-10 h-10 text-[#A0927D]" />
        </div>
        <h2 className="text-2xl font-bold text-[#4A3F2E] mb-2">주문 내역이 없습니다</h2>
        <p className="text-[#6B5642] mb-8">맛있는 식재료를 주문해보세요!</p>
        <Button onClick={onContinueShopping} className="bg-[#8B6F47] hover:bg-[#6B5842] text-white px-8 py-2 h-auto">
          쇼핑하러 가기
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-[#4A3F2E] mb-8">주문 목록 ({orders.length})</h1>
      
      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order.id} className="border border-[#E8DCC4] rounded-xl overflow-hidden bg-white">
            <div className="bg-[#FAF6F0] px-6 py-4 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
              <div>
                <span className="font-bold text-[#4A3F2E] mr-3">{order.date}</span>
                <span className="text-[#A0927D] text-sm">주문번호 {order.id}</span>
              </div>
              <Button variant="ghost" size="sm" className="text-[#6B5642] hover:text-[#4A3F2E] p-0 h-auto">
                주문 상세 보기 <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
            
            <div className="p-6">
              <div className="space-y-6">
                {order.items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-medium text-[#4A3F2E]">{item.name}</h3>
                        <Badge variant="outline" className={`${
                          order.status === 'delivered' ? 'border-green-500 text-green-600' : 
                          order.status === 'shipping' ? 'border-blue-500 text-blue-600' : 
                          'border-[#8B6F47] text-[#8B6F47]'
                        }`}>
                          {order.status === 'delivered' ? '배송완료' : 
                           order.status === 'shipping' ? '배송중' : '결제완료'}
                        </Badge>
                      </div>
                      <p className="text-sm text-[#6B5642] mb-1">
                        {item.price.toLocaleString()}원 / {item.quantity}개
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-6 border-t border-[#E8DCC4] flex justify-end items-center gap-4">
                 <span className="text-[#6B5642]">총 결제금액</span>
                 <span className="text-xl font-bold text-[#D97757]">{order.totalAmount.toLocaleString()}원</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
