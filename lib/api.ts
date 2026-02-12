import axios, { AxiosResponse } from 'axios';
import { toast } from 'sonner';

// 백엔드 공통 응답 구조
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: {
    code: string;
    message: string;
  };
  meta?: any;
}

export interface JwtTokens {
  accessToken: string;
  refreshToken: string;
}

// Vite proxy를 통해 /api로 시작하는 요청은 localhost:8080으로 전달됩니다.
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// 요청 인터셉터: 로컬 스토리지에서 토큰을 가져와 헤더에 삽입
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 응답 인터셉터: ApiResponse 구조에서 data만 추출하여 반환 및 전역 에러 처리
api.interceptors.response.use(
  (response: AxiosResponse<ApiResponse<any>>) => {
    const res = response.data;
    
    // 백엔드 정의 비즈니스 에러 처리 (success: false)
    if (!res.success) {
      const errorMessage = res.error?.message || '알 수 없는 오류가 발생했습니다.';
      toast.error(errorMessage);
      return Promise.reject(res.error);
    }
    
    return res.data;
  },
  (error) => {
    // HTTP 에러 처리 (4xx, 5xx)
    const status = error.response?.status;
    const backendMessage = error.response?.data?.error?.message;
    const defaultMessage = '서버와의 통신이 원활하지 않습니다.';

    switch (status) {
      case 401:
        const isPrivateRequest = error.config?.url?.includes('/private/');
        const hasToken = !!localStorage.getItem('accessToken');

        // 진짜 보호된 요청에서 에러가 났거나, 이미 로그인된 상태에서만 세션 만료 처리
        if (isPrivateRequest && hasToken) {
          toast.error('세션이 만료되었습니다. 다시 로그인해주세요.');
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          
          if (window.location.pathname !== '/login') {
            window.location.href = '/login';
          }
        }
        break;
      case 403:
        toast.error('접근 권한이 없습니다.');
        break;
      case 400:
        toast.error(backendMessage || '잘못된 요청입니다.');
        break;
      case 500:
        toast.error('서버 내부 오류가 발생했습니다.');
        break;
      default:
        toast.error(backendMessage || defaultMessage);
    }

    return Promise.reject(error);
  }
);

export interface Recipe {
  id: number;
  title: string;
  imageUrl: string;
  cookTime: number;
  cookTimeText: string;
  servings: number;
  difficulty: string;
  rating?: number;
  category: string;
  likeCount: number;
  commentsCount: number;
  bookmarkCount: number;
}

export interface RecipeStep {
  stepId: number;
  stepOrder: number;
  title?: string;
  description: string;
  imageUrl?: string;
}

export interface RecipeIngredient {
  ingredientId: number;
  name: string;
  quantity: number;
  unit: string;
}

export interface RecipeDetail {
  recipeImageUrl: string;
  title: string;
  cookTime: number;
  cookTimeText: string;
  servings: number;
  difficulty: string;
  category: string;
  likeCount: number;
  commentCount: number;
  bookmarkCount: number;
  ingredients: { items: RecipeIngredient[] };
  recipeSteps: { items: RecipeStep[] };
}

export interface RecipeDetailResponse {
  detail: RecipeDetail;
  likedByMe: boolean;
  savedByMe: boolean;
}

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
  discount?: number;
}

export interface MyPageResponse {
  summary?: {
    email: string;
    displayName: string;
    profileImageUrl?: string;
  };
  basic?: {
    name: string;
    birth: string;
    zipCode: string;
    address: string;
    addressDetail: string;
  };
}

export interface MyPageStatsResponse {
  recipeCount: number;
  bookmarkCount: number;
  totalViews: number;
}

export const authApi = {
  requestEmailVerify: (email: string) => 
    api.post('/user/public/signup/email-request', { email }),
  confirmEmailVerify: (email: string, code: string) => 
    api.post<any, { signUpToken: string }>('/user/public/signup/email-confirm', { email, code }),
  signUp: (data: any) => 
    api.post('/user/public/signup', data),
  login: (data: any) => 
    api.post<any, JwtTokens>('/user/public/login', data),
  refreshToken: (refreshToken: string) => 
    api.post<any, JwtTokens>('/user/private/refresh', { refreshToken }),
  resetPasswordRequest: (email: string) => 
    api.post('/user/public/password/reset-request', { email }),
  resetPasswordConfirm: (data: any) => 
    api.post('/user/public/password/reset-confirm', data),
  findId: (displayName: string, email: string) => 
    api.get('/user/public/id/find', { params: { displayName, email } }),
};

export const userApi = {
  getMe: (include: string[] = ['SUMMARY']) => 
    api.get('/user/private/me', { params: { include: include.join(',') } }),
  getStats: () => 
    api.get('/user/private/me/stats'),
  updateSummary: (data: any) => 
    api.patch('/user/private/me/summary', data),
  updateBasic: (data: any) => 
    api.patch('/user/private/me/basic', data),
};

export const recipeApi = {
  // 실제 백엔드 엔드포인트에 맞춰 경로 수정
  getAll: (params?: { cursor?: number; size?: number; sort?: string }) => 
    api.get<any, Recipe[]>('/recipe/public/recipe/list', { params }),
  getTrending: () => api.get<any, Recipe[]>('/recipe/public/recipe/list/trending'),
  getById: (id: number) => api.get<any, RecipeDetailResponse>(`/recipe/public/recipe/${id}`),
};

export const productApi = {
  // 스토어 API는 아직 컨트롤러 분석이 덜 되었으므로 추후 보완 필요
  getAll: () => api.get<any, Product[]>('/product/list'), 
  getById: (id: number) => api.get<any, Product>(`/product/${id}`),
};

export default api;
