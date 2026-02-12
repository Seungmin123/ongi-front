
import { useState } from "react";
import Slider from "react-slick";
import { ChevronRight, ShoppingBag } from "lucide-react";
import { ProductCard } from "./ProductCard";
import { products, storeCategories, Product } from "./data";
import { Button } from "../ui/button";

interface StorePageProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export function StorePage({ products, onProductClick, onAddToCart }: StorePageProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProducts = selectedCategory === "all" 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
  };

  const heroItems = products.slice(0, 3); // Just pick first 3 for hero

  return (
    <div className="pb-10">
      {/* Hero Slider */}
      <section className="bg-[#FAF6F0] mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
           <Slider {...sliderSettings} className="hero-slider">
            {heroItems.map((item) => (
              <div key={item.id} className="outline-none px-1">
                <div 
                  className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl cursor-pointer"
                  onClick={() => onProductClick(item)}
                >
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-6 md:p-10 text-white">
                    <h2 className="text-2xl md:text-4xl font-bold mb-2">{item.name}</h2>
                    <p className="text-sm md:text-lg opacity-90 mb-4 line-clamp-2 max-w-2xl">{item.description}</p>
                    <Button className="w-fit bg-[#D97757] hover:bg-[#C06042] border-none text-white">
                      지금 구매하기 <ChevronRight className="ml-1 w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Categories */}
        <div className="flex overflow-x-auto gap-2 pb-4 mb-6 scrollbar-hide">
          {storeCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full whitespace-nowrap text-sm transition-colors ${
                selectedCategory === category.id
                  ? "bg-[#4A3F2E] text-white"
                  : "bg-[#F5EDE2] text-[#6B5642] hover:bg-[#E8DCC4]"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-[#4A3F2E]">
            {storeCategories.find(c => c.id === selectedCategory)?.name} 상품 ({filteredProducts.length})
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onClick={() => onProductClick(product)}
              onAddToCart={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
