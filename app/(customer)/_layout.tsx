import { Stack } from "expo-router";

/**
 * Customer layout - handles all customer-facing screens
 * No auth protection for now - direct access
 */
export default function CustomerLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="home" />
      <Stack.Screen name="search" />
      <Stack.Screen name="restaurant/[id]" />
      <Stack.Screen name="streetfood/[id]" />
      <Stack.Screen name="theatre/[id]" />
      <Stack.Screen name="vendor/[id]" />
      <Stack.Screen name="menu/[id]" />
      <Stack.Screen name="cart" />
      <Stack.Screen name="token" />
      <Stack.Screen name="orders" />
      <Stack.Screen name="saved" />
      <Stack.Screen name="support" />
      <Stack.Screen name="settings" />
    </Stack>
  );
}
