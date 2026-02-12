# 온기 (Ongi) Frontend Project

"온기 (Ongi)" is a React-based web application designed as a comprehensive platform for recipe sharing and food-related e-commerce. The name "Ongi" (warmth in Korean) signifies a welcoming and cozy space for cooking enthusiasts.

## 🚀 Project Overview

- **Purpose:** A community-driven recipe sharing platform integrated with a specialized store for fresh ingredients, seasonings, and kitchenware.
- **Main Technologies:**
    - **Framework:** React (TypeScript)
    - **Styling:** Tailwind CSS
    - **Icons:** Lucide React
    - **UI Components:** [shadcn/ui](https://ui.shadcn.com/) (Radix UI)
    - **Notifications:** Sonner
- **Architecture:** Feature-based component structure with a centralized `App.tsx` managing routing and global state via React hooks.

## 🛠 Key Features

### 📖 Recipe Ecosystem
- **Discovery:** Infinite scrolling feed of recipes on the home page.
- **Categorization:** Search recipes by nutrition profile (High protein, Low carb, Keto, etc.).
- **Details:** Comprehensive recipe views with cooking time, servings, difficulty, and nutritional info.
- **Creation:** Multi-step recipe upload interface for users.

### 🛒 Store & E-commerce
- **Marketplace:** Product listings for fresh food, sauces, and kitchenware.
- **Cart & Checkout:** Full shopping cart management and mock checkout flow.
- **Order History:** Persistent (session-based) tracking of user orders.
- **Seller Tools:** Interface for adding and managing products.

### 👥 Community & User Management
- **Community Hub:** Post feed and editor for user interaction.
- **Authentication:** Complete flow including Login, Sign Up, Find ID, and Password Reset.
- **My Page:** Personalized dashboard for managing user recipes and saved content.

## 📂 Directory Structure

- `components/`: Core functional components.
    - `ui/`: Reusable UI building blocks (Buttons, Inputs, Dialogs, etc. - following shadcn/ui).
    - `store/`: Store-specific logic, UI, and mock data.
    - `figma/`: Utility components (e.g., `ImageWithFallback`).
- `styles/`: Global CSS configurations including Tailwind directives.
- `App.tsx`: The main application orchestrator.

## ⌨️ Development Commands

This project appears to be a prototype or generated from a design tool (Figma Make). Standard build scripts may not be present in the repository.

- **TODO:** Identify or set up `package.json` for standard npm/yarn commands (`npm start`, `npm run build`).
- **Dependencies:** Ensure `lucide-react`, `sonner`, `clsx`, `tailwind-merge`, and Radix UI primitives are installed if setting up a local development environment.

## 📝 Conventions

- **State Management:** Uses React `useState` for UI and mock data state.
- **Mock Data:** Data structures and initial states are defined in `components/store/data.ts` and `App.tsx`.
- **Responsive Design:** Mobile-first layout using Tailwind responsive classes and a custom `useMobile` hook for viewport-specific rendering (e.g., using Sheets on mobile vs. separate pages on desktop).
- **Styling:** Consistent use of a warm color palette (e.g., `#FAF6F0`, `#8B6F47`, `#D97757`) to align with the "Ongi" brand identity.
