import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useCartStore } from "@/store/cartStore";
import { tw } from "@/utils/tw";

/**
 * Cart Icon Component with Badge
 * Shows cart icon with item count badge
 */
export default function CartIcon() {
  const router = useRouter();
  const itemCount = useCartStore((state) => state.getItemCount());

  if (itemCount === 0) return null;

  return (
    <TouchableOpacity
      onPress={() => router.push("/(customer)/cart")}
      style={styles.container}
      activeOpacity={0.7}
    >
      <Text style={tw('text-2xl')}>🛒</Text>
      <View style={styles.badge}>
        <Text style={tw('text-white text-xs font-bold')}>{itemCount}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#EF4444',
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
});
