import { useState, useEffect, useCallback, useRef } from "react";
import {
  Search,
  User,
  TrendingUp,
  BookOpen,
  Menu,
  Upload,
  MessageSquare,
  Users,
  Store,
  ShoppingBag,
  Loader2
} from "lucide-react";
import { RecipeCard } from "./components/RecipeCard";
import { FeaturedCarousel } from "./components/FeaturedCarousel";
import { PopularRecipes } from "./components/PopularRecipes";
import { AddRecipe } from "./components/AddRecipe";
import { RecipeDetail } from "./components/RecipeDetail";
import { Login } from "./components/Login";
import { SignUp } from "./components/SignUp";
import { MyPage } from "./components/MyPage";
import { FindId } from "./components/FindId";
import { ChangePassword } from "./components/ChangePassword";
import { SearchPage } from "./components/SearchPage";
import { ResetPassword } from "./components/ResetPassword";
import { EmailVerification } from "./components/EmailVerification";
import { MyRecipesList } from "./components/MyRecipesList";
import { SavedRecipesList } from "./components/SavedRecipesList";
import { BottomNav } from "./components/BottomNav";
import { Community } from "./components/Community";
import { CommunityPostEditor } from "./components/CommunityPostEditor";
import { CommunityPostDetail } from "./components/CommunityPostDetail";
import { StorePage } from "./components/store/StorePage";
import { ProductDetail } from "./components/store/ProductDetail";
import { Cart } from "./components/store/Cart";
import { Checkout } from "./components/store/Checkout";
import { OrderHistory } from "./components/store/OrderHistory";
import { ProductForm } from "./components/store/ProductForm";
import { Product, CartItem, Order } from "./components/store/data";
import { Button } from "./components/ui/button";
import { toast } from "sonner";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "./components/ui/sheet";
import { useMobile } from "./components/ui/use-mobile";
import { recipeApi, productApi, Recipe } from "./lib/api";

// 페이지 타입 정의
export type PageType = 
  | "home" 
  | "recipe-detail" 
  | "login" 
  | "signup" 
  | "mypage" 
  | "find-id" 
  | "reset-password" 
  | "change-password" 
  | "email-verification"
  | "search"
  | "community"
  | "community-post-create"
  | "community-post-detail"
  | "my-recipes-list"
  | "saved-recipes-list"
  | "add-recipe"
  | "store"
  | "store-detail"
  | "cart"
  | "checkout"
  | "order-history"
  | "add-product"
  | "popular"
  | "nutrition";

const nutritionCategories = [
  { id: "high-protein", name: "고단백", icon: "💪" },
  { id: "low-carb", name: "저탄수화물", icon: "🥗" },
  { id: "high-fiber", name: "고섬유질", icon: "🌾" },
  { id: "low-fat", name: "저지방", icon: "🥙" },
  { id: "vegetarian", name: "채식", icon: "🥬" },
  { id: "keto", name: "키토", icon: "🥑" },
];

export default function App() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [currentPage, setCurrentPage] = useState<PageType>("home");
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [selectedPostId, setSelectedPostId] = useState<number | null>(null);
  const [selectedNutrition, setSelectedNutrition] = useState<string | null>(null);
  const [signUpData, setSignUpData] = useState<any>(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem("accessToken"));
  const [menuOpen, setMenuOpen] = useState(false);
  
  // 손맛 구현을 위한 ref
  const isAtBottomRef = useRef(false);
  const wheelAccumulatorRef = useRef(0);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>([]);

  const isMobile = useMobile();

  // 로그인 상태 체크 함수
  const checkLoginStatus = useCallback(() => {
    const token = localStorage.getItem("accessToken");
    setIsLoggedIn(!!token);
    return !!token;
  }, []);

  // 초기 상태 및 라우트 가드
  useEffect(() => {
    const authenticated = checkLoginStatus();

    const privatePages: PageType[] = [
      "add-recipe", 
      "mypage", 
      "cart", 
      "checkout", 
      "order-history", 
      "my-recipes-list", 
      "saved-recipes-list",
      "community-post-create"
    ];

    if (privatePages.includes(currentPage) && !authenticated) {
      toast.error("로그인이 필요한 서비스입니다.");
      setCurrentPage("login");
    }
  }, [currentPage, checkLoginStatus]);

  // API 데이터 로드
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const recipeList = await recipeApi.getAll({ size: 20 });
        setRecipes(recipeList);
        if (recipeList.length < 20) setHasMore(false);
      } catch (error) {
        console.error("Failed to fetch recipes:", error);
      }
    };

    const fetchProducts = async () => {
      // 상품 목록은 로그인이 되어 있을 때만 시도 (401 에러 방지)
      const token = localStorage.getItem("accessToken");
      if (!token) return;
      
      try {
        const productList = await productApi.getAll();
        setProducts(productList);
      } catch (error) {
        // 비필수 데이터(상품) 조회 실패는 전체 로그인을 해제하지 않도록 에러를 여기서 차단
        console.error("Background product fetch failed, keeping session:", error);
      }
    };

    fetchRecipes();
    fetchProducts();
  }, [isLoggedIn]); // 로그인 상태가 변할 때마다 상품 목록 다시 가져옴

  // 실제 데이터를 더 불러오는 함수
  const loadMoreRecipes = useCallback(async () => {
    if (isLoadingMore || !hasMore) return;
    
    setIsLoadingMore(true);
    wheelAccumulatorRef.current = 0; // 로딩 시작하면 축적된 휠 값 리셋

    try {
      const lastRecipe = recipes[recipes.length - 1];
      const nextCursor = lastRecipe ? lastRecipe.id : undefined;
      
      if (!nextCursor) {
        setHasMore(false);
        setIsLoadingMore(false);
        return;
      }

      const newRecipes = await recipeApi.getAll({ 
        cursor: nextCursor,
        size: 20 
      });
      
      if (newRecipes.length > 0) {
        setRecipes(prev => [...prev, ...newRecipes]);
        if (newRecipes.length < 20) {
          setHasMore(false);
        }
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.error("Failed to load more recipes:", error);
    } finally {
      setIsLoadingMore(false);
    }
  }, [isLoadingMore, hasMore, recipes]);

  // 스크롤 바닥 상태 실시간 감시
  useEffect(() => {
    const handleScroll = () => {
      if (currentPage !== "home") return;
      const scrollTop = window.scrollY;
      const clientHeight = window.innerHeight;
      const scrollHeight = document.documentElement.scrollHeight;

      // 완전 바닥에 닿았는지 확인 (여유 2px)
      isAtBottomRef.current = scrollTop + clientHeight >= scrollHeight - 2;
      
      // 바닥에서 멀어지면 휠 축적값 리셋
      if (!isAtBottomRef.current) {
        wheelAccumulatorRef.current = 0;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentPage]);

  // 바닥에서의 "추가 휠 조작" 감지
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (currentPage !== "home" || isLoadingMore || !hasMore) return;

      // 바닥에 닿은 상태에서 아래로 휠을 굴릴 때
      if (isAtBottomRef.current && e.deltaY > 0) {
        wheelAccumulatorRef.current += e.deltaY;

        // 일정 임계치(예: 150)를 넘으면 데이터를 불러옴 (손맛 조절 포인트)
        if (wheelAccumulatorRef.current > 150) {
          console.log("Triggering load more by intentional wheel tug!");
          loadMoreRecipes();
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [currentPage, isLoadingMore, hasMore, loadMoreRecipes]);

  const displayedRecipes = recipes;
  const featuredRecipes = recipes.slice(0, 6);

  const handleRecipeClick = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    if (!isMobile) {
      setCurrentPage("recipe-detail");
    }
  };

  const handleCloseDetail = () => {
    setSelectedRecipe(null);
    if (currentPage === "recipe-detail") {
      setCurrentPage("home");
    }
  };

  const handleNavigate = (page: string, data?: any) => {
    setCurrentPage(page as PageType);
    if (page === "community-post-detail" && typeof data === "number") {
      setSelectedPostId(data);
    }
    if (page === "email-verification" && data) {
      setSignUpData(data);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBottomNavClick = (page: PageType) => {
    setCurrentPage(page);
    setSelectedRecipe(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
    
    if (currentPage === "store") {
      toast.success(`${product.name}이(가) 장바구니에 담겼습니다.`);
    }
  };

  const handleUpdateCartQuantity = (id: number, quantity: number) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const handleRemoveFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckoutComplete = () => {
    const newOrder: Order = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString(),
      items: [...cart],
      totalAmount: cart.reduce((sum, item) => {
        const price = item.discount 
          ? Math.round(item.price * (1 - item.discount / 100)) 
          : item.price;
        return sum + price * item.quantity;
      }, 0),
      status: "paid"
    };
    
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    setCurrentPage("order-history");
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage("store-detail");
  };

  const menuItems = [
    { id: "store", label: "스토어", icon: Store },
    { id: "popular", label: "인기 레시피", icon: TrendingUp },
    { id: "nutrition", label: "영양소별 검색", icon: BookOpen },
    { id: "community", label: "커뮤니티", icon: Users },
    ...(isLoggedIn ? [{ id: "add-recipe", label: "레시피 업로드", icon: Upload }] : []),
  ];

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-[#FAF6F0] border-b border-[#E8DCC4] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMenuOpen(true)}
                className="md:hidden hover:bg-[#E8DCC4]"
              >
                <Menu className="w-5 h-5 text-[#8B6F47]" />
              </Button>
              
              <div
                className="cursor-pointer"
                onClick={() => {
                  setCurrentPage("home");
                  setSelectedRecipe(null);
                }}
              >
                <h1 className="text-xl text-[#D97757]">온기</h1>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCurrentPage("cart")}
                className="hover:bg-[#E8DCC4] relative"
              >
                <ShoppingBag className="w-5 h-5 text-[#8B6F47]" />
                {cart.length > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-[#D97757] rounded-full" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCurrentPage("search")}
                className="hover:bg-[#E8DCC4]"
              >
                <Search className="w-5 h-5 text-[#8B6F47]" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCurrentPage("mypage")}
                className="hover:bg-[#E8DCC4]"
              >
                <User className="w-5 h-5 text-[#8B6F47]" />
              </Button>
            </div>
          </div>

          <div className="border-t border-[#E8DCC4] overflow-x-auto scrollbar-hide">
            <div className="flex items-center gap-8 px-4 sm:px-6 lg:px-8 min-w-max mx-auto max-w-7xl">
              <button
                onClick={() => setCurrentPage("store")}
                className={`py-3 text-sm transition-colors whitespace-nowrap relative flex items-center gap-1 ${
                  currentPage === "store" || currentPage.startsWith("store-")
                    ? "text-[#D97757] font-medium"
                    : "text-[#8B6F47] hover:text-[#D97757]"
                }`}
              >
                <Store className="w-4 h-4" />
                스토어
                {(currentPage === "store" || currentPage.startsWith("store-")) && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D97757]" />
                )}
              </button>
              <button
                onClick={() => setCurrentPage("popular")}
                className={`py-3 text-sm transition-colors whitespace-nowrap relative ${
                  currentPage === "popular"
                    ? "text-[#D97757]"
                    : "text-[#8B6F47] hover:text-[#D97757]"
                }`}
              >
                인기 레시피
                {currentPage === "popular" && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D97757]" />
                )}
              </button>
              <button
                onClick={() => setCurrentPage("nutrition")}
                className={`py-3 text-sm transition-colors whitespace-nowrap relative ${
                  currentPage === "nutrition"
                    ? "text-[#D97757]"
                    : "text-[#8B6F47] hover:text-[#D97757]"
                }`}
              >
                영양소별 검색
                {currentPage === "nutrition" && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D97757]" />
                )}
              </button>
              <button
                onClick={() => setCurrentPage("community")}
                className={`py-3 text-sm transition-colors whitespace-nowrap relative ${
                  currentPage === "community"
                    ? "text-[#D97757]"
                    : "text-[#8B6F47] hover:text-[#D97757]"
                }`}
              >
                커뮤니티
                {currentPage === "community" && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D97757]" />
                )}
              </button>
              {isLoggedIn && (
                <button
                  onClick={() => setCurrentPage("add-recipe")}
                  className={`py-3 text-sm transition-colors whitespace-nowrap relative ${
                    currentPage === "add-recipe"
                      ? "text-[#D97757]"
                      : "text-[#8B6F47] hover:text-[#D97757]"
                  }`}
                >
                  레시피 업로드
                  {currentPage === "add-recipe" && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D97757]" />
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="bg-white">
          <SheetHeader>
            <SheetTitle className="text-[#4A3F2E]">메뉴</SheetTitle>
          </SheetHeader>
          <div className="mt-6 flex flex-col gap-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant="ghost"
                  onClick={() => {
                    setCurrentPage(item.id as PageType);
                    setMenuOpen(false);
                  }}
                  className={`justify-start ${
                    currentPage === item.id
                      ? "bg-[#D4B896] text-[#4A3F2E]"
                      : "text-[#6B5642] hover:bg-[#E8D5BC]"
                  }`}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  {item.label}
                </Button>
              );
            })}
            <div className="my-2 border-t border-[#E8DCC4]" />
            <Button
               variant="ghost"
               onClick={() => {
                 setCurrentPage("order-history");
                 setMenuOpen(false);
               }}
               className={`justify-start ${
                 currentPage === "order-history"
                   ? "bg-[#D4B896] text-[#4A3F2E]"
                   : "text-[#6B5642] hover:bg-[#E8D5BC]"
               }`}
             >
              <ShoppingBag className="w-5 h-5 mr-3" />
              주문 내역
            </Button>
            <Button
               variant="ghost"
               onClick={() => {
                 setCurrentPage("add-product");
                 setMenuOpen(false);
               }}
               className={`justify-start ${
                 currentPage === "add-product"
                   ? "bg-[#D4B896] text-[#4A3F2E]"
                   : "text-[#6B5642] hover:bg-[#E8D5BC]"
               }`}
             >
              <Upload className="w-5 h-5 mr-3" />
              상품 등록 (판매자)
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      <main className="pb-20 md:pb-8">
        {currentPage === "home" && (
          <>
            <section className="bg-gradient-to-b from-[#FAF6F0] to-white py-8">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FeaturedCarousel
                  recipes={featuredRecipes}
                  onRecipeClick={handleRecipeClick}
                />
              </div>
            </section>

            <section className="py-8">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-6">
                  <h2 className="text-2xl text-[#4A3F2E]">모든 레시피</h2>
                  <p className="text-sm text-[#6B5642] mt-1">
                    바닥에서 한 번 더 스크롤하여 더 많은 레시피를 확인하세요
                  </p>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {displayedRecipes.map((recipe) => (
                    <div
                      key={recipe.id}
                      onClick={() => handleRecipeClick(recipe)}
                      className="cursor-pointer"
                    >
                      <RecipeCard recipe={recipe} />
                    </div>
                  ))}
                </div>

                <div className="h-24 w-full flex justify-center items-center">
                  {isLoadingMore ? (
                    <Loader2 className="w-8 h-8 text-[#8B6F47] animate-spin" />
                  ) : hasMore ? (
                    <div className="text-[#A39382] text-sm animate-pulse">
                      ↓ 한 번 더 굴려서 다음 레시피 보기
                    </div>
                  ) : recipes.length > 0 ? (
                    <div className="text-center py-4 border-t border-[#E8DCC4] w-full">
                      <p className="text-[#A39382]">모든 레시피를 확인했습니다</p>
                    </div>
                  ) : null}
                </div>
              </div>
            </section>
          </>
        )}

        {currentPage === "store" && (
          <StorePage 
            products={products}
            onProductClick={handleProductClick}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentPage === "store-detail" && selectedProduct && (
          <ProductDetail 
            product={selectedProduct}
            onClose={() => setCurrentPage("store")}
            onAddToCart={handleAddToCart}
            onBuyNow={(product, quantity) => {
              handleAddToCart(product, quantity);
              setCurrentPage("cart");
            }}
          />
        )}

        {currentPage === "cart" && (
          <Cart 
            items={cart}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveFromCart}
            onCheckout={() => setCurrentPage("checkout")}
            onContinueShopping={() => setCurrentPage("store")}
          />
        )}

        {currentPage === "checkout" && (
          <Checkout 
            items={cart}
            onBack={() => setCurrentPage("cart")}
            onComplete={handleCheckoutComplete}
          />
        )}

        {currentPage === "order-history" && (
          <OrderHistory 
            orders={orders}
            onContinueShopping={() => setCurrentPage("store")}
          />
        )}

        {currentPage === "add-product" && (
          <ProductForm 
            onBack={() => setCurrentPage("store")}
            onSubmit={(data) => {
              setCurrentPage("store");
            }}
          />
        )}

        {currentPage === "popular" && (
          <PopularRecipes recipes={recipes} onRecipeClick={handleRecipeClick} />
        )}

        {currentPage === "nutrition" && (
          <section className="py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-8">
                <h2 className="text-2xl text-[#4A3F2E] mb-4">영양소별 레시피 검색</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                  {nutritionCategories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedNutrition(
                        selectedNutrition === category.id ? null : category.id
                      )}
                      className={`p-4 rounded-xl transition-all ${
                        selectedNutrition === category.id
                          ? "bg-[#8B6F47] text-white shadow-lg"
                          : "bg-[#FAF6F0] text-[#4A3F2E] hover:bg-[#E8D5BC] border border-[#D4B896]"
                      }`}
                    >
                      <div className="text-2xl mb-2">{category.icon}</div>
                      <div className="text-sm">{category.name}</div>
                    </button>
                  ))}
                </div>
              </div>

              {selectedNutrition && (
                <div>
                  <h3 className="text-xl text-[#4A3F2E] mb-4">
                    {nutritionCategories.find(c => c.id === selectedNutrition)?.name} 레시피
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {recipes.slice(0, 8).map((recipe) => (
                      <div
                        key={recipe.id}
                        onClick={() => handleRecipeClick(recipe)}
                        className="cursor-pointer"
                      >
                        <RecipeCard recipe={recipe} />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {currentPage === "recipe-detail" && selectedRecipe && (
          <div className="max-w-4xl mx-auto">
            <RecipeDetail
              recipe={selectedRecipe}
              onClose={handleCloseDetail}
              relatedRecipes={recipes.filter(r => r.id !== selectedRecipe.id).slice(0, 5)}
            />
          </div>
        )}

        {currentPage === "search" && (
          <SearchPage recipes={recipes} onRecipeClick={handleRecipeClick} />
        )}

        {currentPage === "community" && (
          <Community onNavigate={handleNavigate} />
        )}

        {currentPage === "community-post-create" && (
          <CommunityPostEditor onNavigate={handleNavigate} />
        )}

        {currentPage === "community-post-detail" && selectedPostId && (
          <CommunityPostDetail
            postId={selectedPostId}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === "my-recipes-list" && (
          <MyRecipesList recipes={recipes.slice(0, 4)} onRecipeClick={handleRecipeClick} />
        )}

        {currentPage === "saved-recipes-list" && (
          <SavedRecipesList recipes={recipes.slice(0, 3)} onRecipeClick={handleRecipeClick} />
        )}

        {currentPage === "add-recipe" && <AddRecipe />}

        {currentPage === "login" && <Login onNavigate={handleNavigate} />}

        {currentPage === "signup" && <SignUp onNavigate={handleNavigate} />}

        {currentPage === "mypage" && <MyPage onNavigate={handleNavigate} />}

        {currentPage === "find-id" && <FindId onNavigate={handleNavigate} />}

        {currentPage === "change-password" && (
          <ChangePassword onNavigate={handleNavigate} />
        )}

        {currentPage === "reset-password" && (
          <ResetPassword onNavigate={handleNavigate} />
        )}

        {currentPage === "email-verification" && (
          <EmailVerification 
            email={signUpData?.email}
            signUpData={signUpData}
            onNavigate={handleNavigate} 
          />
        )}
      </main>

      {isMobile && (
        <Sheet open={!!selectedRecipe && currentPage !== "recipe-detail"} onOpenChange={(open) => !open && handleCloseDetail()}>
          <SheetContent
            side="right"
            className="w-full p-0 bg-white"
            hideClose={true}
          >
            {selectedRecipe && (
              <RecipeDetail
                recipe={selectedRecipe}
                onClose={handleCloseDetail}
                relatedRecipes={recipes.filter(r => r.id !== selectedRecipe.id).slice(0, 5)}
              />
            )}
          </SheetContent>
        </Sheet>
      )}

      <BottomNav
        currentPage={currentPage}
        isLoggedIn={isLoggedIn}
        onNavigate={handleBottomNavClick}
      />

      <footer className="hidden md:block bg-[#D4B896] border-t border-[#C19A6B] py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#6B5642]">© 2025 온기. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
