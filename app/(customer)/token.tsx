import { useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { useOrderStore } from "@/store/orderStore";
import { tw } from "@/utils/tw";

/**
 * Token Screen - Shows order token for street vendors
 * Features:
 * - Animated colored badge
 * - Order number
 * - Item details
 * - Order status
 */
export default function TokenScreen() {
  const router = useRouter();
  const { currentOrder, setCurrentOrder } = useOrderStore();
  const scaleAnim = new Animated.Value(0);
  const rotateAnim = new Animated.Value(0);

  useEffect(() => {
    // Animate token badge on mount
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.loop(
        Animated.sequence([
          Animated.timing(rotateAnim, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(rotateAnim, {
            toValue: 0,
            duration: 2000,
            useNativeDriver: true,
          }),
        ])
      ),
    ]).start();
  }, []);

  // If no current order, redirect to home
  useEffect(() => {
    if (!currentOrder) {
      router.replace("/(customer)/home");
    }
  }, [currentOrder]);

  if (!currentOrder || currentOrder.vendorType !== "street") {
    return null;
  }

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  // Get color name from hex
  const getColorName = (color?: string) => {
    if (!color) return "Unknown";
    const colorMap: { [key: string]: string } = {
      "#0000FF": "Blue",
      "#FF0000": "Red",
      "#FFFF00": "Yellow",
      "#00FF00": "Green",
      "#FF00FF": "Magenta",
      "#00FFFF": "Cyan",
      blue: "Blue",
      red: "Red",
      yellow: "Yellow",
      green: "Green",
    };
    return colorMap[color.toLowerCase()] || color;
  };

  // Get color value (handle both hex and color names)
  const getColorValue = (color?: string) => {
    if (!color) return "#0000FF";
    const colorMap: { [key: string]: string } = {
      blue: "#0000FF",
      red: "#FF0000",
      yellow: "#FFFF00",
      green: "#00FF00",
      magenta: "#FF00FF",
      cyan: "#00FFFF",
    };
    return colorMap[color.toLowerCase()] || color;
  };

  const tokenColor = getColorValue(currentOrder.tokenColor);
  const tokenName = getColorName(currentOrder.tokenColor);

  // Get status label
  const getStatusLabel = () => {
    switch (currentOrder.status) {
      case "pending":
        return "Order Pending";
      case "confirmed":
        return "Order Confirmed";
      case "preparing":
        return "Preparing Your Order";
      case "ready":
        return "Ready for Pickup";
      case "completed":
        return "Order Completed";
      default:
        return "Order Placed";
    }
  };

  // Get status color
  const getStatusColor = () => {
    switch (currentOrder.status) {
      case "pending":
        return "#FF9500";
      case "confirmed":
        return "#007AFF";
      case "preparing":
        return "#FF9500";
      case "ready":
        return "#34C759";
      case "completed":
        return "#34C759";
      default:
        return "#000000";
    }
  };

  return (
    <View style={tw('flex-1 bg-white items-center justify-center px-6')}>
      <View style={tw('items-center')}>
        {/* Animated Token Badge */}
        <Animated.View
          style={[
            styles.tokenBadge,
            {
              backgroundColor: tokenColor,
              transform: [
                { scale: scaleAnim },
                { rotate: spin },
              ],
            },
          ]}
        >
          <Text style={tw('text-white text-4xl font-bold')}>{tokenName[0]}</Text>
        </Animated.View>

        {/* Token Info */}
        <View style={tw('items-center mt-8')}>
          <Text style={tw('text-3xl font-bold text-gray-900 mb-2')}>
            Your Token is {tokenName}
          </Text>
          <Text style={tw('text-xl text-gray-600 mb-6')}>
            {currentOrder.tokenName} ×{" "}
            {currentOrder.items.reduce((sum, item) => sum + item.quantity, 0)}
          </Text>

          {/* Order Number */}
          <View style={tw('bg-gray-100 rounded-xl px-6 py-4 mb-6')}>
            <Text style={tw('text-gray-600 text-sm mb-1')}>Order Number</Text>
            <Text style={tw('text-3xl font-bold text-gray-900')}>
              #{currentOrder.orderNumber.toString().padStart(4, "0")}
            </Text>
          </View>

          {/* Order Status */}
          <View
            style={[
              tw('rounded-full px-6 py-3 mb-6'),
              { backgroundColor: getStatusColor() + "20" },
            ]}
          >
            <Text
              style={[
                tw('font-semibold text-lg'),
                { color: getStatusColor() },
              ]}
            >
              {getStatusLabel()}
            </Text>
          </View>

          {/* Vendor Info */}
          <View style={tw('items-center mb-8')}>
            <Text style={tw('text-gray-600 mb-1')}>From</Text>
            <Text style={tw('text-xl font-semibold text-gray-900')}>
              {currentOrder.vendorName}
            </Text>
          </View>

          {/* Order Items Summary */}
          <View style={tw('w-full mb-8')}>
            <Text style={tw('text-lg font-bold text-gray-900 mb-3')}>
              Order Summary
            </Text>
            {currentOrder.items.map((item) => (
              <View
                key={item.itemId}
                style={tw('flex-row justify-between items-center py-2 border-b border-gray-100')}
              >
                <View style={tw('flex-row items-center flex-1')}>
                  {item.color && (
                    <View
                      style={[
                        tw('w-4 h-4 rounded-full mr-2'),
                        { backgroundColor: getColorValue(item.color) },
                      ]}
                    />
                  )}
                  <Text style={tw('text-gray-900')}>
                    {item.itemName} × {item.quantity}
                  </Text>
                </View>
                <Text style={tw('text-gray-700 font-semibold')}>
                  ₹{item.price * item.quantity}
                </Text>
              </View>
            ))}
            <View style={tw('flex-row justify-between items-center pt-3 mt-2 border-t border-gray-200')}>
              <Text style={tw('text-lg font-bold text-gray-900')}>Total</Text>
              <Text style={tw('text-xl font-bold text-gray-900')}>
                ₹{currentOrder.total.toFixed(2)}
              </Text>
            </View>
          </View>

          {/* Action Buttons */}
          <TouchableOpacity
            onPress={() => {
              setCurrentOrder(null);
              router.replace("/(customer)/home");
            }}
            style={tw('bg-black rounded-full px-8 py-4 w-full items-center mb-3')}
          >
            <Text style={tw('text-white font-semibold text-lg')}>
              Back to Home
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push("/(customer)/home")}
            style={tw('bg-gray-100 rounded-full px-8 py-4 w-full items-center')}
          >
            <Text style={tw('text-gray-900 font-semibold text-lg')}>
              Order More
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tokenBadge: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});
