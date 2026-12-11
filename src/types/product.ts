export type ProductCategory =
  | 'all'
  | 'ko-ylaklar'
  | 'kostyumlar'
  | 'kundalik'
  | 'klassik'
  | 'ustki'
  | 'yubka-shim'
  | 'aksessuarlar';

export type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'discount';

export type GarmentSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'Universal';

export type AtelierIllustrationType = 'knitwear' | 'blouse' | 'trousers' | 'gown';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  price: number;
  oldPrice?: number;
  discountPercent?: number;
  image?: string;
  atelierType?: AtelierIllustrationType;
  description: string;
  fabricNote: string;
  sizes: GarmentSize[];
  requiresSizeSelection: boolean;
  colors: ProductColor[];
  isNew?: boolean;
  isPopular?: boolean;
  viewsLabel: string;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  categoryLabel: string;
  price: number;
  image?: string;
  atelierType?: AtelierIllustrationType;
  size: GarmentSize;
  colorName: string;
  colorHex: string;
  quantity: number;
}

export interface CategoryInfo {
  id: ProductCategory;
  label: string;
  shortLabel: string;
  subtitle: string;
}
