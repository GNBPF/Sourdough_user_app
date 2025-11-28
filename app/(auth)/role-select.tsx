import { useEffect } from "react";
import { View, Text, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { tw } from "@/utils/tw";

/**
 * Role selection screen - Auto-redirects to customer home
 * This is a USER-ONLY app, so we automatically redirect to customer screens
 */
export default function RoleSelectScreen() {
  const router = useRouter();

  useEffect(() => {
    // Auto-redirect to customer home (this is a user-only app)
    router.replace("/(customer)/home");
  }, []);

  return (
    <View style={tw('flex-1 bg-white items-center justify-center')}>
      <ActivityIndicator size="large" color="#000" />
      <Text style={tw('mt-4 text-gray-600')}>Loading...</Text>
    </View>
  );
}
