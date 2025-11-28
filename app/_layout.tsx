import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";

/**
 * Root layout component
 * No auth provider for now - direct access to home after onboarding
 */
export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(customer)" />
        <Stack.Screen name="+not-found" />
      </Stack>
    </GestureHandlerRootView>
  );
}
