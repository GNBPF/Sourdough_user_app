import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Outlet } from "@/types/outlet";
import { MenuCategory, MenuItem } from "@/types/menu";

interface OutletDetails {
  outlet: Outlet | null;
  categoriesWithItems: MenuCategory[];
  loading: boolean;
  error: string | null;
}

/**
 * Hook to fetch complete outlet details including menu categories and items
 */
export function useOutletDetails(outletId: string | null): OutletDetails {
  const [outlet, setOutlet] = useState<Outlet | null>(null);
  const [categoriesWithItems, setCategoriesWithItems] = useState<MenuCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!outletId) {
      setLoading(false);
      return;
    }

    const fetchOutletDetails = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch outlet
        const { data: outletData, error: outletError } = await supabase
          .from("outlet")
          .select("*")
          .eq("id", outletId)
          .single();

        if (outletError) {
          throw new Error(`Failed to fetch outlet: ${outletError.message}`);
        }

        if (!outletData) {
          throw new Error("Outlet not found");
        }

        setOutlet(outletData as Outlet);

        // Fetch categories
        const { data: categoriesData, error: categoriesError } = await supabase
          .from("menu_category")
          .select("*")
          .eq("outlet_id", outletId)
          .order("name", { ascending: true });

        if (categoriesError) {
          console.warn("Error fetching categories:", categoriesError);
        }

        // Fetch menu items
        const { data: itemsData, error: itemsError } = await supabase
          .from("menu_item")
          .select("*")
          .eq("outlet_id", outletId)
          .order("name", { ascending: true });

        if (itemsError) {
          console.warn("Error fetching menu items:", itemsError);
        }

        // Merge items under categories
        const categories = (categoriesData || []).map((category) => ({
          ...category,
          items: (itemsData || []).filter(
            (item: MenuItem) => item.category_id === category.id
          ),
        })) as MenuCategory[];

        // If no categories exist, create an "All Items" category with all items
        if (categories.length === 0 && itemsData && itemsData.length > 0) {
          setCategoriesWithItems([
            {
              id: "all",
              outlet_id: outletId,
              name: "All Items",
              created_at: new Date().toISOString(),
              items: itemsData as MenuItem[],
            },
          ]);
        } else {
          setCategoriesWithItems(categories);
        }
      } catch (err) {
        console.error("Error fetching outlet details:", err);
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    fetchOutletDetails();
  }, [outletId]);

  return { outlet, categoriesWithItems, loading, error };
}

