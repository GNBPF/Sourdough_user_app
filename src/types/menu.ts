export interface MenuCategory {
  id: string;
  outlet_id: string;
  name: string;
  created_at: string;
  items?: MenuItem[];
}

export interface MenuItem {
  id: string;
  outlet_id: string;
  category_id: string;
  name: string;
  price: number;
  description: string | null;
  image_urls: string[] | null;
  is_available: boolean;
  created_at: string;
}

