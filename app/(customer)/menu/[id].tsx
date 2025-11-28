import { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { OutletService } from "@/services/outletService";
import { useCartStore } from "@/store/cartStore";
import { tw } from "@/utils/tw";

/**
 * Menu screen - Displays vendor menu items
 * Features:
 * - Menu items with prices
 * - Add to cart functionality
 * - Cart icon with badge
 * - Token color display for street vendors
 */
export default function MenuScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [vendor, setVendor] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const { addItem, getVendorItems } = useCartStore();
  const cartItems = getVendorItems(id || "");

  useEffect(() => {
    if (!id) return;

    const fetchVendor = async () => {
      try {
        const outlet = await OutletService.getOutletById(id);
        if (outlet) {
          const menu = await OutletService.getOutletMenu(id);
          setVendor({
            id: outlet.id,
            name: outlet.name,
            type: outlet.type,
            image: outlet.image_url || "https://via.placeholder.com/400",
            menu: menu.reduce((acc, item) => {
              acc[item.id] = item;
              return acc;
            }, {} as any),
          });
        }
      } catch (error) {
        console.error("Error fetching vendor:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchVendor();
  }, [id]);

  // Handle add to cart
  const handleAddToCart = (item: any) => {
    if (!vendor) return;

    addItem({
      vendorId: vendor.id,
      vendorName: vendor.name,
      vendorType: vendor.type,
      itemId: item.id,
      itemName: item.name,
      price: item.price,
      color: item.color, // Token color for street vendors
    });
  };

  // Get item quantity in cart
  const getItemQuantity = (itemId: string) => {
    const item = cartItems.find((i) => i.itemId === itemId);
    return item?.quantity || 0;
  };

  // Get color name from hex
  const getColorName = (color?: string) => {
    if (!color) return "";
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

  if (loading) {
    return (
      <View style={tw('flex-1 bg-white items-center justify-center')}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  if (!vendor) {
    return (
      <View style={tw('flex-1 bg-white items-center justify-center px-6')}>
        <Text style={tw('text-xl text-gray-600')}>Vendor not found</Text>
        <TouchableOpacity
          onPress={() => router.back()}
          style={tw('mt-4 bg-black rounded-full px-6 py-3')}
        >
          <Text style={tw('text-white font-semibold')}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={tw('flex-1 bg-white')}>
      {/* Header */}
      <View style={tw('bg-white px-4 pt-12 pb-4 border-b border-gray-200')}>
        <View style={tw('flex-row items-center justify-between mb-2')}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={tw('text-2xl')}>←</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => router.push("/(customer)/cart")}
            style={tw('relative')}
          >
            <Text style={tw('text-2xl')}>🛒</Text>
            {cartItems.length > 0 && (
              <View style={[tw('absolute -top-2 -right-2 bg-red-500 rounded-full w-5 h-5 items-center justify-center'), { position: 'absolute', top: -8, right: -8 }]}>
                <Text style={tw('text-white text-xs font-bold')}>
                  {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
        <Text style={tw('text-2xl font-bold text-gray-900')}>{vendor.name}</Text>
        <Text style={tw('text-gray-600 mt-1')}>
          {vendor.type === "street"
            ? "Street Vendor"
            : vendor.type === "restaurant"
            ? "Restaurant"
            : "Theatre"}
        </Text>
      </View>

      {/* Vendor Image */}
      <Image
        source={{ uri: vendor.image || "https://via.placeholder.com/400" }}
        style={tw('w-full h-48')}
        resizeMode="cover"
      />

      {/* Menu Items */}
      <ScrollView style={tw('flex-1 px-4 py-4')}>
        <Text style={tw('text-xl font-bold text-gray-900 mb-4')}>Menu</Text>

        {Object.values(vendor.menu || {}).map((item) => {
          const quantity = getItemQuantity(item.id);
          const isStreetVendor = vendor.type === "street";

          return (
            <View
              key={item.id}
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
              <View style={tw('flex-row justify-between items-start mb-2')}>
                <View style={tw('flex-1')}>
                  <Text style={tw('text-lg font-semibold text-gray-900 mb-1')}>
                    {item.name}
                  </Text>
                  {isStreetVendor && item.color && (
                    <View style={tw('flex-row items-center mt-2')}>
                      <View
                        style={[
                          tw('w-6 h-6 rounded-full mr-2'),
                          { backgroundColor: item.color },
                        ]}
                      />
                      <Text style={tw('text-gray-600 text-sm')}>
                        Token: {getColorName(item.color)}
                      </Text>
                    </View>
                  )}
                </View>
                <Text style={tw('text-lg font-bold text-gray-900')}>
                  ₹{item.price}
                </Text>
              </View>

              {/* Quantity Controls */}
              {quantity > 0 ? (
                <View style={tw('flex-row items-center justify-between mt-3')}>
                  <View style={tw('flex-row items-center gap-4')}>
                    <TouchableOpacity
                      onPress={() => {
                        const currentQty = getItemQuantity(item.id);
                        if (currentQty > 0) {
                          useCartStore
                            .getState()
                            .updateQuantity(vendor.id, item.id, currentQty - 1);
                        }
                      }}
                      style={tw('bg-gray-200 rounded-full w-8 h-8 items-center justify-center')}
                    >
                      <Text style={tw('text-gray-900 font-bold')}>−</Text>
                    </TouchableOpacity>
                    <Text style={tw('text-lg font-semibold')}>{quantity}</Text>
                    <TouchableOpacity
                      onPress={() => handleAddToCart(item)}
                      style={tw('bg-gray-200 rounded-full w-8 h-8 items-center justify-center')}
                    >
                      <Text style={tw('text-gray-900 font-bold')}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ) : (
                <TouchableOpacity
                  onPress={() => handleAddToCart(item)}
                  style={tw('bg-black rounded-full py-3 mt-3 items-center')}
                >
                  <Text style={tw('text-white font-semibold')}>Add to Cart</Text>
                </TouchableOpacity>
              )}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}
