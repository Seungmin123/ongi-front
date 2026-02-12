import { useState, useEffect } from "react";
import { Home, TrendingUp, Bookmark, User, Upload, Users, Store } from "lucide-react";

interface BottomNavProps {
  currentPage: string;
  isLoggedIn: boolean;
  onNavigate: (page: any) => void;
}

export function BottomNav({ currentPage, isLoggedIn, onNavigate }: BottomNavProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;
    let hideTimeout: NodeJS.Timeout;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          
          // 아래로 스크롤 시 숨김
          if (currentScrollY > lastScrollY && currentScrollY > 100) {
            setIsVisible(false);
            clearTimeout(hideTimeout);
          } else if (currentScrollY < lastScrollY) {
            // 위로 스크롤 시 바로 보임
            setIsVisible(true);
            clearTimeout(hideTimeout);
          }
          
          setLastScrollY(currentScrollY);
          ticking = false;

          // 스크롤 멈춤 감지 - 1초 후 다시 보이기
          clearTimeout(hideTimeout);
          hideTimeout = setTimeout(() => {
            setIsVisible(true);
          }, 1000);
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(hideTimeout);
    };
  }, [lastScrollY]);

  const navItems = [
    { id: "home", label: "홈", icon: Home },
    { id: "store", label: "스토어", icon: Store },
    { id: "community", label: "커뮤니티", icon: Users },
    ...(isLoggedIn ? [{ id: "add-recipe", label: "업로드", icon: Upload }] : []),
    { id: "mypage", label: "마이", icon: User },
  ];

  return (
    <nav
      className={`md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#D4B896] z-50 transition-transform duration-300 shadow-lg ${
        isVisible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className={`grid ${navItems.length === 5 ? 'grid-cols-5' : 'grid-cols-4'} h-16`}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id as any)}
              className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                isActive
                  ? "text-[#8B6F47]"
                  : "text-[#A39382] hover:text-[#8B6F47]"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "fill-[#8B6F47]" : ""}`} />
              <span className="text-[10px]">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
