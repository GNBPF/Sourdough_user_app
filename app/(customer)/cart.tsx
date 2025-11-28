import { View, Text, ScrollView, TouchableOpacity, Alert, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useCartStore } from "@/store/cartStore";
import { useOrderStore } from "@/store/orderStore";
import { tw } from "@/utils/tw";

/**
 * Cart screen - Displays cart items and checkout
 * Features:
 * - List of cart items with quantities
 * - Quantity adjustment
 * - Subtotal calculation
 * - Checkout functionality
 */
export default function CartScreen() {
  const router = useRouter();
  const { items, removeItem, updateQuantity, getTotal, clearCart } =
    useCartStore();
  const { createOrder } = useOrderStore();
  const total = getTotal();

  // Group items by vendor
  const itemsByVendor = items.reduce((acc, item) => {
    if (!acc[item.vendorId]) {
      acc[item.vendorId] = {
        vendorId: item.vendorId,
        vendorName: item.vendorName,
        vendorType: item.vendorType,
        items: [],
      };
    }
    acc[item.vendorId].items.push(item);
    return acc;
  }, {} as {
    [key: string]: {
      vendorId: string;
      vendorName: string;
      vendorType: "street" | "restaurant" | "theatre";
      items: typeof items;
    };
  });

  // Handle checkout
  const handleCheckout = () => {
    if (items.length === 0) {
      Alert.alert("Cart Empty", "Please add items to cart first");
      return;
    }

    // Create order for each vendor
    Object.values(itemsByVendor).forEach((vendorGroup) => {
      createOrder({
        vendorId: vendorGroup.vendorId,
        vendorName: vendorGroup.vendorName,
        vendorType: vendorGroup.vendorType,
        items: vendorGroup.items,
        total: vendorGroup.items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        ),
        status: "pending",
      });
    });

    // Clear cart and navigate to token screen (for street vendors) or home
    const hasStreetVendor = Object.values(itemsByVendor).some(
      (v) => v.vendorType === "street"
    );

    clearCart();

    if (hasStreetVendor) {
      router.replace("/(customer)/token");
    } else {
      Alert.alert("Order Placed", "Your order has been placed successfully!", [
        {
          text: "OK",
          onPress: () => router.replace("/(customer)/home"),
        },
      ]);
    }
  };

  // Get color name from hex
  const getColorName = (color?: string) => {
    if (!color) return "";
    const colorMap: { [key: string]: string } = {
      "#0000FF": "Blue",
      "#FF0000": "Red",
      "#FFFF00": "Yellow",
      "#00FF00": "Green",
      blue: "Blue",
      red: "Red",
      yellow: "Yellow",
      green: "Green",
    };
    return colorMap[color.toLowerCase()] || color;
  };

  return (
    <View style={tw('flex-1 bg-white')}>
      {/* Header */}
      <View style={tw('bg-white px-4 pt-12 pb-4 border-b border-gray-200')}>
        <View style={tw('flex-row items-center justify-between')}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={tw('text-2xl')}>←</Text>
          </TouchableOpacity>
          <Text style={tw('text-2xl font-bold text-gray-900')}>Cart</Text>
          <View style={tw('w-8')} />
        </View>
      </View>

      {items.length === 0 ? (
        <View style={tw('flex-1 items-center justify-center px-6')}>
          <Text style={tw('text-2xl font-bold text-gray-900 mb-2')}>
            Your cart is empty
          </Text>
          <Text style={tw('text-gray-600 text-center mb-6')}>
            Add items from vendors to get started
          </Text>
          <TouchableOpacity
            onPress={() => router.replace("/(customer)/home")}
            style={tw('bg-black rounded-full px-8 py-4')}
          >
            <Text style={tw('text-white font-semibold text-lg')}>
              Browse Vendors
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <ScrollView style={tw('flex-1 px-4 py-4')}>
            {/* Group items by vendor */}
            {Object.values(itemsByVendor).map((vendorGroup) => (
              <View key={vendorGroup.vendorId} style={tw('mb-6')}>
                <Text style={tw('text-lg font-bold text-gray-900 mb-3')}>
                  {vendorGroup.vendorName}
                </Text>

                {vendorGroup.items.map((item) => (
                  <View
                    key={`${item.vendorId}-${item.itemId}`}
                    style={[
                      tw('bg-white rounded-xl p-4 mb-3 border border-gray-100'),
                      {
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 1 },
                        shadowOpacity: 0.05,
                        shadowRadius: 2,
                        elevation: 2,
                        borderWidth: 1,
                      },
                    ]}
                  >
                    <View style={tw('flex-row justify-between items-start mb-3')}>
                      <View style={tw('flex-1')}>
                        <Text style={tw('text-lg font-semibold text-gray-900 mb-1')}>
                          {item.itemName}
                        </Text>
                        {vendorGroup.vendorType === "street" && item.color && (
                          <View style={tw('flex-row items-center mt-1')}>
                            <View
                              style={[
                                tw('w-5 h-5 rounded-full mr-2'),
                                { backgroundColor: item.color },
                              ]}
                            />
                            <Text style={tw('text-gray-600 text-sm')}>
                              {getColorName(item.color)} Token
                            </Text>
                          </View>
                        )}
                      </View>
                      <Text style={tw('text-lg font-bold text-gray-900')}>
                        ₹{item.price * item.quantity}
                      </Text>
                    </View>

                    {/* Quantity Controls */}
                    <View style={tw('flex-row items-center justify-between')}>
                      <View style={tw('flex-row items-center gap-4')}>
                        <TouchableOpacity
                          onPress={() => {
                            if (item.quantity > 1) {
                              updateQuantity(
                                item.vendorId,
                                item.itemId,
                                item.quantity - 1
                              );
                            } else {
                              removeItem(item.vendorId, item.itemId);
                            }
                          }}
                          style={tw('bg-gray-200 rounded-full w-8 h-8 items-center justify-center')}
                        >
                          <Text style={tw('text-gray-900 font-bold')}>−</Text>
                        </TouchableOpacity>
                        <Text style={tw('text-lg font-semibold')}>
                          {item.quantity}
                        </Text>
                        <TouchableOpacity
                          onPress={() =>
                            updateQuantity(
                              item.vendorId,
                              item.itemId,
                              item.quantity + 1
                            )
                          }
                          style={tw('bg-gray-200 rounded-full w-8 h-8 items-center justify-center')}
                        >
                          <Text style={tw('text-gray-900 font-bold')}>+</Text>
                        </TouchableOpacity>
                      </View>
                      <TouchableOpacity
                        onPress={() => removeItem(item.vendorId, item.itemId)}
                      >
                        <Text style={tw('text-red-500 font-semibold')}>
                          Remove
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              </View>
            ))}
          </ScrollView>

          {/* Checkout Footer */}
          <View style={tw('border-t border-gray-200 px-4 py-4 bg-white')}>
            <View style={tw('flex-row justify-between items-center mb-4')}>
              <Text style={tw('text-xl font-semibold text-gray-900')}>
                Subtotal
              </Text>
              <Text style={tw('text-2xl font-bold text-gray-900')}>
                ₹{total.toFixed(2)}
              </Text>
            </View>
            <TouchableOpacity
              onPress={handleCheckout}
              style={tw('bg-black rounded-full py-4 items-center')}
            >
              <Text style={tw('text-white font-semibold text-lg')}>
                Place Order
              </Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}
