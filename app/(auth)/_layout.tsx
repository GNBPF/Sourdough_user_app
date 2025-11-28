import { Stack } from "expo-router";
import { useAuthNavigation } from "@/navigation";

/**
 * Auth layout - handles authentication flow screens
 */
export default function AuthRoutesLayout() {
  useAuthNavigation();

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="auth-loading" />
      <Stack.Screen name="login" />
      <Stack.Screen name="otp-verify" />
      <Stack.Screen name="onboarding" />
      <Stack.Screen name="welcome" />
      <Stack.Screen name="email" />
      <Stack.Screen name="sign-up" />
      <Stack.Screen name="phone" />
      <Stack.Screen name="otp" />
      <Stack.Screen name="role-select" />
    </Stack>
  );
}
