import { useEffect, useRef } from "react";
import { useRouter } from "expo-router";
import { supabase } from "@/lib/supabase";

/**
 * Navigation helper for auth state management
 * Sets up Supabase auth state listener
 * Auto-navigates on auth state changes
 */
export function useAuthNavigation() {
  const router = useRouter();
  const listenerRef = useRef<any>(null);
  const isNavigatingRef = useRef(false);

  useEffect(() => {
    // Wait a bit before setting up listener to avoid navigation errors
    const setupListener = setTimeout(() => {
      // Set up auth state change listener
      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        // Skip INITIAL_SESSION event to avoid duplicate navigations
        if (_event === "INITIAL_SESSION") {
          return;
        }

        if (isNavigatingRef.current) {
          return;
        }

        console.log("🔄 Auth state changed:", _event, session ? "Session exists" : "No session");

        isNavigatingRef.current = true;

        if (session) {
          console.log("✅ User authenticated, navigating to home");
          setTimeout(() => {
            router.replace("/(customer)/home");
            isNavigatingRef.current = false;
          }, 100);
        } else {
          console.log("❌ User not authenticated, navigating to login");
          setTimeout(() => {
            router.replace("/(auth)/login");
            isNavigatingRef.current = false;
          }, 100);
        }
      });

      listenerRef.current = subscription;
    }, 500);

    return () => {
      clearTimeout(setupListener);
      if (listenerRef.current) {
        listenerRef.current.unsubscribe();
      }
    };
  }, [router]);
}

