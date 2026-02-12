
import { useState } from "react";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { CartItem } from "./data";
import { toast } from "sonner";

interface CheckoutProps {
  items: CartItem[];
  onBack: () => void;
  onComplete: () => void;
}

export function Checkout({ items, onBack, onComplete }: CheckoutProps) {
  const [step, setStep] = useState<"address" | "payment" | "complete">("address");
  const [address, setAddress] = useState({
    name: "",
    phone: "",
    zipcode: "",
    address: "",
    detail: ""
  });

  const totalAmount = items.reduce((sum, item) => {
    const price = item.discount 
      ? Math.round(item.price * (1 - item.discount / 100)) 
      : item.price;
    return sum + price * item.quantity;
  }, 0);
  
  const shippingFee = totalAmount > 50000 ? 0 : 3000;
  const finalAmount = totalAmount + shippingFee;

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.name || !address.phone || !address.address) {
      toast.error("모든 정보를 입력해주세요.");
      return;
    }
    setStep("payment");
  };

  const handlePayment = () => {
    setStep("complete");
    // Mock processing
    setTimeout(() => {
      onComplete();
    }, 3000);
  };

  if (step === "complete") {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-[#4A3F2E] mb-2">주문이 완료되었습니다!</h2>
        <p className="text-[#6B5642] mb-8">
          주문하신 상품이 안전하게 배송될 예정입니다.<br/>
          잠시 후 주문 내역 페이지로 이동합니다.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-xl font-bold text-[#4A3F2E]">주문/결제</h1>
      </div>

      <div className="grid gap-8">
        {/* Address Step */}
        <Card className={`${step === "address" ? "border-[#8B6F47] shadow-md" : "opacity-60"}`}>
          <CardHeader>
            <CardTitle className="text-lg">배송지 정보</CardTitle>
          </CardHeader>
          <CardContent>
            {step === "address" ? (
              <form onSubmit={handleAddressSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">받는 분</Label>
                    <Input 
                      id="name" 
                      value={address.name} 
                      onChange={e => setAddress({...address, name: e.target.value})}
                      placeholder="이름"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">연락처</Label>
                    <Input 
                      id="phone" 
                      value={address.phone} 
                      onChange={e => setAddress({...address, phone: e.target.value})}
                      placeholder="010-0000-0000"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">주소</Label>
                  <div className="flex gap-2">
                    <Input 
                      value={address.zipcode} 
                      onChange={e => setAddress({...address, zipcode: e.target.value})}
                      placeholder="우편번호" 
                      className="w-32"
                    />
                    <Button type="button" variant="outline">주소 찾기</Button>
                  </div>
                  <Input 
                    value={address.address} 
                    onChange={e => setAddress({...address, address: e.target.value})}
                    placeholder="기본 주소"
                    className="mb-2"
                  />
                  <Input 
                    value={address.detail} 
                    onChange={e => setAddress({...address, detail: e.target.value})}
                    placeholder="상세 주소"
                  />
                </div>
                <Button type="submit" className="w-full mt-4 bg-[#8B6F47] hover:bg-[#6B5842]">
                  다음 단계로
                </Button>
              </form>
            ) : (
              <div className="text-sm text-[#6B5642]">
                {address.name} / {address.phone}<br/>
                {address.address} {address.detail}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Payment Step */}
        <Card className={`${step === "payment" ? "border-[#8B6F47] shadow-md" : "opacity-60"}`}>
          <CardHeader>
            <CardTitle className="text-lg">결제 정보</CardTitle>
          </CardHeader>
          <CardContent>
            {step === "payment" && (
              <div className="space-y-6">
                <div className="space-y-4">
                  <h3 className="font-medium text-[#4A3F2E]">결제 수단</h3>
                  <RadioGroup defaultValue="card">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="card" id="card" />
                      <Label htmlFor="card">신용/체크카드</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="transfer" id="transfer" />
                      <Label htmlFor="transfer">계좌이체</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="kakao" id="kakao" />
                      <Label htmlFor="kakao">카카오페이</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="border-t border-dashed border-[#E8DCC4] pt-4 space-y-2">
                  <div className="flex justify-between text-[#6B5642]">
                    <span>총 상품 금액</span>
                    <span>{totalAmount.toLocaleString()}원</span>
                  </div>
                  <div className="flex justify-between text-[#6B5642]">
                    <span>배송비</span>
                    <span>{shippingFee.toLocaleString()}원</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold text-[#D97757] pt-2">
                    <span>최종 결제 금액</span>
                    <span>{finalAmount.toLocaleString()}원</span>
                  </div>
                </div>

                <Button onClick={handlePayment} className="w-full bg-[#D97757] hover:bg-[#C06042] text-white h-12 text-lg">
                  {finalAmount.toLocaleString()}원 결제하기
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
