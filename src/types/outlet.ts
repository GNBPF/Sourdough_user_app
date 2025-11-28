export type OutletType = "street" | "restaurant" | "theatre";

export interface Outlet {
  id: string;
  vendor_id: string;
  name: string;
  type: OutletType;
  address: string | null;
  latitude: number;
  longitude: number;
  image_url: string | null;
  description: string | null;
  rating: number | null;
  created_at: string;
  distance?: number;
}

