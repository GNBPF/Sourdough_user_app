import { useEffect, useState } from "react";
import { View, ActivityIndicator, Text } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { supabase } from "@/lib/supabase";
import { tw } from "@/utils/tw";

/**
 * AuthLoading Screen
 * Checks for existing session and onboarding status
 * Flow:
 * - If session exists → Home
 * - Else if not onboarded → Onboarding
 * - Else → Login
 */
export default function AuthLoading() {
  const router = useRouter();
  const [hasNavigated, setHasNavigated] = useState(false);

  useEffect(() => {
    if (hasNavigated) return;

    const checkAuthAndOnboarding = async () => {
      try {
        // Wait a bit for router to be ready
        await new Promise((resolve) => setTimeout(resolve, 200));

        // Check Supabase session
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (session) {
          console.log("✅ Session found, redirecting to home");
          setHasNavigated(true);
          router.replace("/(customer)/home");
          return;
        }

        // Check onboarding flag
        const onboarded = await AsyncStorage.getItem("has_onboarded");

        if (onboarded !== "true") {
          console.log("📱 First time user, redirecting to onboarding");
          setHasNavigated(true);
          router.replace("/(auth)/onboarding");
        } else {
          console.log("❌ No session, redirecting to login");
          setHasNavigated(true);
          router.replace("/(auth)/login");
        }
      } catch (error) {
        console.error("❌ Error checking auth/onboarding:", error);
        setHasNavigated(true);
        router.replace("/(auth)/login");
      }
    };

    checkAuthAndOnboarding();
  }, [router, hasNavigated]);

  return (
    <View style={tw("flex-1 bg-white items-center justify-center")}>
      <ActivityIndicator size="large" color="#6366F1" />
      <Text style={tw("mt-4 text-gray-500")}>Checking authentication...</Text>
    </View>
  );
}
