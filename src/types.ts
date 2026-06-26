export type Category =
  | 'therapeutic'
  | 'purposeful'
  | 'avocado'
  | 'dragonfruit'
  | 'refreshing'
  | 'wellness-tea'
  | 'coffee'
  | 'kids'
  | 'sugarcane'
  | 'breakfast';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  tags: string[];
  calories?: number;
  color: string; // Tailwind bg color or hex
  ingredients: string[];
  isPopular?: boolean;
  isNew?: boolean;
}

export interface CustomIngredient {
  id: string;
  name: string;
  category: 'base' | 'fruit' | 'superfood';
  color: string; // hex code for liquid blending
  calories: number;
  vitaminC: number; // percentage of DV
  protein: number; // grams
  energy: number; // 1-100 scale
  detox: number; // 1-100 scale
  price: number;
  icon?: string;
  benefit: string;
}

export interface CartItem {
  id: string; // Can be menu item id or custom-id for custom blends
  name: string;
  price: number;
  quantity: number;
  image?: string;
  color?: string; // used for custom blend visual
  description?: string;
  isCustom?: boolean;
  selectedIngredients?: string[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  source: 'Google' | 'Direct';
}
