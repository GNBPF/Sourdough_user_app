import { useEffect, useState } from "react";
import { View, ActivityIndicator, Text } from "react-native";
import { useRouter } from "expo-router";
import { tw } from "@/utils/tw";

/**
 * Root index route - redirects to AuthLoading
 * AuthLoading handles all routing logic (session + onboarding check)
 */
export default function Index() {
  const router = useRouter();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Wait for router to be ready before navigating
    const timer = setTimeout(() => {
      setIsReady(true);
      router.replace("/(auth)/auth-loading");
    }, 100);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View style={tw('flex-1 bg-white items-center justify-center')}>
      <ActivityIndicator size="large" color="#6366F1" />
      <Text style={tw('mt-4 text-gray-500')}>Loading...</Text>
    </View>
  );
}
