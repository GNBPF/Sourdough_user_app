import { supabase } from "@/lib/supabase";
import { Outlet } from "@/types/outlet";

/**
 * Outlet Service
 * Handles all Supabase queries for outlets using exact schema
 */
export class OutletService {
  /**
   * Fetch all outlets from Supabase
   */
  static async getAllOutlets(): Promise<Outlet[]> {
    const { data, error } = await supabase.from("outlet").select("*");

    if (error) {
      if (error.code === "PGRST301" || error.message.includes("permission denied") || error.message.includes("policy")) {
        throw new Error(
          `Row Level Security (RLS) is blocking the query.\n\n` +
          `Please check your Supabase RLS policies:\n` +
          `1. Go to Supabase Dashboard → Authentication → Policies\n` +
          `2. Create a policy for the 'outlet' table:\n` +
          `   - Policy name: "Allow anonymous read"\n` +
          `   - Operation: SELECT\n` +
          `   - Target roles: anon\n` +
          `   - Policy: true (allow all)\n\n` +
          `Or run this SQL in Supabase SQL Editor:\n` +
          `CREATE POLICY "Allow anonymous read" ON outlet FOR SELECT USING (true);`
        );
      }
      
      throw new Error(
        `Failed to fetch outlets: ${error.message}\n\n` +
        `Error code: ${error.code}\n` +
        `Please check your Supabase configuration.`
      );
    }

    if (!data || data.length === 0) {
      return [];
    }
    
    return data as Outlet[];
  }

  /**
   * Get outlet by ID
   */
  static async getOutletById(id: string): Promise<Outlet | null> {
    const { data, error } = await supabase
      .from("outlet")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      console.error(`Error fetching outlet ${id}:`, error);
      return null;
    }

    return data as Outlet | null;
  }

  /**
   * Get outlet with vendor information
   */
  static async getOutletWithVendor(id: string): Promise<any | null> {
    const { data, error } = await supabase
      .from("outlet")
      .select("*, vendor(*)")
      .eq("id", id)
      .single();

    if (error) {
      console.error(`Error fetching outlet with vendor ${id}:`, error);
      return null;
    }

    return data;
  }

  /**
   * Get menu items for an outlet
   */
  static async getOutletMenu(outletId: string): Promise<any[]> {
    const { data, error } = await supabase
      .from("menu_item")
      .select("*")
      .eq("outlet_id", outletId);

    if (error) {
      console.error(`Error fetching menu items for outlet ${outletId}:`, error);
      return [];
    }

    return data || [];
  }

  /**
   * Get outlets by type
   */
  static async getOutletsByType(type: "street" | "restaurant" | "theatre"): Promise<Outlet[]> {
    const { data, error } = await supabase
      .from("outlet")
      .select("*")
      .eq("type", type);

    if (error) {
      console.error(`Error fetching ${type} outlets:`, error);
      return [];
    }

    return (data || []) as Outlet[];
  }

  /**
   * Subscribe to outlet changes (realtime)
   */
  static subscribeToOutlets(
    callback: (outlets: Outlet[]) => void
  ): () => void {
    const channel = supabase
      .channel("outlet-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "outlet",
        },
        async () => {
          try {
            const outlets = await OutletService.getAllOutlets();
            callback(outlets);
          } catch (err) {
            console.error("Error refetching outlets:", err);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }
}
