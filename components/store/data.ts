
export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isBest?: boolean;
  discount?: number; // percent
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  totalAmount: number;
  status: "paid" | "shipping" | "delivered";
}

export const products: Product[] = [
  {
    id: 1,
    name: "프리미엄 한우 국거리 1등급",
    price: 35000,
    image: "https://images.unsplash.com/photo-1607330283038-161b4028ce37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWVmJTIwa29yZWFufGVufDF8fHx8MTc2MzQzNTg4Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "fresh",
    description: "진한 국물 맛을 내는 1등급 한우 국거리입니다. 미역국, 소고기 뭇국 등에 최적화되어 있습니다.",
    rating: 4.9,
    reviewCount: 120,
    isBest: true,
    discount: 10
  },
  {
    id: 2,
    name: "유기농 야채 모듬 세트",
    price: 18900,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMHZlZ2V0YWJsZXN8ZW58MXx8fHwxNzYzNDM1ODg4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "fresh",
    description: "당일 수확한 신선한 유기농 야채들을 골고루 담았습니다. 샐러드나 쌈 채소로 즐기세요.",
    rating: 4.8,
    reviewCount: 85,
    isNew: true
  },
  {
    id: 3,
    name: "전통 옹기 발효 된장 1kg",
    price: 22000,
    image: "https://images.unsplash.com/photo-1582218037307-2a6230f8373b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrb3JlYW4lMjBzb3klMjBiZWFufGVufDF8fHx8MTc2MzQzNTg4OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "sauce",
    description: "3년 숙성된 깊은 맛의 전통 된장입니다. 찌개나 무침 요리에 깊은 풍미를 더해줍니다.",
    rating: 4.7,
    reviewCount: 230,
    isBest: true
  },
  {
    id: 4,
    name: "스테인리스 3중 바닥 냄비",
    price: 45000,
    image: "https://images.unsplash.com/photo-1584990347449-a0846b1e29e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raW5nJTIwcG90fGVufDF8fHx8MTc2MzQzNTg5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "kitchenware",
    description: "열 전도율이 뛰어난 3중 바닥 구조로 요리가 더욱 맛있어집니다. 내구성이 강해 오래 사용할 수 있습니다.",
    rating: 4.6,
    reviewCount: 56,
    discount: 15
  },
  {
    id: 5,
    name: "셰프의 선택 칼 세트",
    price: 89000,
    image: "https://images.unsplash.com/photo-1593618998160-e34015e67543?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVmJTIwa25pZmV8ZW58MXx8fHwxNzYzNDM1ODkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "kitchenware",
    description: "전문가용 고탄소 스테인리스 스틸로 제작된 칼 세트입니다. 절삭력이 뛰어나고 그립감이 좋습니다.",
    rating: 4.9,
    reviewCount: 42,
    isNew: true
  },
  {
    id: 6,
    name: "고소한 참기름 300ml",
    price: 15000,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXNhbWUlMjBvaWx8ZW58MXx8fHwxNzYzNDM1ODk1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "sauce",
    description: "통참깨를 저온 압착하여 고소한 향이 살아있는 참기름입니다. 나물 무침이나 비빔밥에 필수입니다.",
    rating: 4.8,
    reviewCount: 150
  },
  {
    id: 7,
    name: "무항생제 달걀 15구",
    price: 8500,
    image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZ2dzfGVufDF8fHx8MTc2MzQzNTg5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "fresh",
    description: "건강한 닭이 낳은 신선한 무항생제 달걀입니다. 노른자가 탱글탱글 살아있습니다.",
    rating: 4.7,
    reviewCount: 320,
    isBest: true
  },
  {
    id: 8,
    name: "올리브 오일 엑스트라 버진",
    price: 12000,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2xpdmUlMjBvaWx8ZW58MXx8fHwxNzYzNDM1OTAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "sauce",
    description: "신선한 올리브를 냉압착하여 만든 엑스트라 버진 등급의 오일입니다. 샐러드 드레싱으로 좋습니다.",
    rating: 4.6,
    reviewCount: 98
  }
];

export const storeCategories = [
  { id: "all", name: "전체" },
  { id: "fresh", name: "신선식품" },
  { id: "sauce", name: "양념/오일" },
  { id: "kitchenware", name: "주방용품" },
  { id: "processed", name: "가공식품" },
];
