export type Language = 'ar' | 'en';

export interface CollectionItem {
  id: string;
  title: {
    ar: string;
    en: string;
  };
  category: {
    ar: string;
    en: string;
  };
  description: {
    ar: string;
    en: string;
  };
  image: string;
  price?: string;
  dimensions?: string;
}

export interface CraftFeature {
  id: string;
  title: {
    ar: string;
    en: string;
  };
  description: {
    ar: string;
    en: string;
  };
  iconName: string;
}

export interface WoodEssence {
  id: string;
  name: {
    ar: string;
    en: string;
  };
  origin: {
    ar: string;
    en: string;
  };
  color: string;
  hex: string;
  description: {
    ar: string;
    en: string;
  };
  grainPattern: string;
}
