export interface PerfumeSize {
  ml: number;
  price: number; // in Moroccan Dirhams (MAD)
  arLabel: string;
  enLabel: string;
}

export interface Perfume {
  id: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  category: 'traditional' | 'french' | 'niche' | 'home';
  image: string;
  rating: number;
  bestSeller: boolean;
  notes: {
    topAr: string[];
    topEn: string[];
    heartAr: string[];
    heartEn: string[];
    baseAr: string[];
    baseEn: string[];
  };
  sizes: PerfumeSize[];
}

export interface CartItem {
  perfume: Perfume;
  selectedSize: PerfumeSize;
  quantity: number;
}

export interface ScentQuizQuestion {
  id: number;
  textAr: string;
  textEn: string;
  options: {
    id: string;
    textAr: string;
    textEn: string;
    weight: Record<string, number>; // maps perfume tags/categories to rating boosts
  }[];
}

export interface BespokeBlend {
  name: string;
  baseNote: string;
  heartNote: string;
  topNote: string;
  bottleSize: number;
  totalPrice: number;
}

export type Language = 'ar' | 'en';
