
import { ShoppingCart, Star } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Product } from "./data";

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
  onAddToCart?: (e: React.MouseEvent) => void;
}

export function ProductCard({ product, onClick, onAddToCart }: ProductCardProps) {
  return (
    <Card 
      className="overflow-hidden cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 border-[#D4B896] bg-white group"
      onClick={onClick}
    >
      <div className="relative aspect-square overflow-hidden">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {product.discount && (
          <Badge className="absolute top-2 left-2 bg-red-500 text-white border-none">
            {product.discount}% OFF
          </Badge>
        )}
        {(product.isNew || product.isBest) && (
          <Badge className={`absolute top-2 right-2 border-none ${product.isNew ? "bg-[#8B7355]" : "bg-[#D97757]"} text-white`}>
            {product.isNew ? "NEW" : "BEST"}
          </Badge>
        )}
      </div>
      <CardContent className="p-4">
        <h3 className="mb-1 text-base font-medium line-clamp-1 text-[#4A3F2E]">{product.name}</h3>
        
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-3 h-3 fill-[#FEE500] text-[#FEE500]" />
          <span className="text-xs font-medium text-[#4A3F2E]">{product.rating}</span>
          <span className="text-xs text-[#A0927D]">({product.reviewCount})</span>
        </div>

        <div className="flex items-center justify-between mt-3">
          <div className="flex flex-col">
            {product.discount ? (
              <>
                <span className="text-xs text-[#A0927D] line-through">
                  {product.price.toLocaleString()}원
                </span>
                <span className="text-lg font-bold text-[#D97757]">
                  {Math.round(product.price * (1 - product.discount / 100)).toLocaleString()}원
                </span>
              </>
            ) : (
              <span className="text-lg font-bold text-[#4A3F2E]">
                {product.price.toLocaleString()}원
              </span>
            )}
          </div>
          <Button 
            size="icon" 
            variant="ghost" 
            className="h-8 w-8 rounded-full bg-[#FAF6F0] hover:bg-[#E8DCC4] text-[#8B6F47]"
            onClick={onAddToCart}
          >
            <ShoppingCart className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
