import React, { useMemo, useRef, useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Linking,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { tw } from "@/utils/tw";
import { useOutletDetails } from "@/hooks/useOutletDetails";
import { MenuCategory, MenuItem } from "@/types/menu";

interface VendorPopupCardProps {
  vendor: any | null;
  onClose: () => void;
}

export default function VendorPopupCard({ vendor, onClose }: VendorPopupCardProps) {
  const router = useRouter();
  const bottomSheetRef = useRef<BottomSheet>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  const { outlet, categoriesWithItems, loading, error } = useOutletDetails(
    vendor?.id || null
  );

  const snapPoints = useMemo(() => ["50%", "90%"], []);

  useEffect(() => {
    if (vendor) {
      bottomSheetRef.current?.expand();
    } else {
      bottomSheetRef.current?.close();
    }
  }, [vendor]);

  useEffect(() => {
    if (categoriesWithItems.length > 0 && !selectedCategoryId) {
      setSelectedCategoryId(categoriesWithItems[0].id);
    }
  }, [categoriesWithItems]);

  if (!vendor) {
    return null;
  }

  const selectedCategory = categoriesWithItems.find(
    (cat) => cat.id === selectedCategoryId
  );

  const handleDirections = () => {
    if (!outlet) return;
    const url = `https://www.google.com/maps/dir/?api=1&destination=${outlet.latitude},${outlet.longitude}`;
    Linking.openURL(url).catch(() => {
      Alert.alert("Error", "Could not open maps");
    });
  };

  const handleViewFullMenu = () => {
    if (vendor.type === "street") {
      router.push(`/(customer)/streetfood/${vendor.id}`);
    } else if (vendor.type === "restaurant") {
      router.push(`/(customer)/restaurant/${vendor.id}`);
    } else if (vendor.type === "theatre") {
      router.push(`/(customer)/theatre/${vendor.id}`);
    }
  };

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={-1}
      snapPoints={snapPoints}
      enablePanDownToClose
      onClose={onClose}
      backgroundStyle={styles.bottomSheetBackground}
      handleIndicatorStyle={styles.handleIndicator}
      style={styles.bottomSheet}
    >
      {loading ? (
        <View style={tw("flex-1 items-center justify-center py-12")}>
          <ActivityIndicator size="large" color="#6366F1" />
          <Text style={tw("text-gray-500 mt-4")}>Loading menu...</Text>
        </View>
      ) : error ? (
        <View style={tw("flex-1 items-center justify-center py-12 px-4")}>
          <Text style={tw("text-red-500 text-center")}>{error}</Text>
        </View>
      ) : (
        <BottomSheetScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={tw("px-4 pb-6")}>
            {outlet && (
              <>
                <Image
                  source={{
                    uri: outlet.image_url || "https://via.placeholder.com/400",
                  }}
                  style={styles.outletImage}
                  resizeMode="cover"
                />

                <View style={tw("mt-4")}>
                  <View style={tw("flex-row justify-between items-start mb-3")}>
                    <View style={tw("flex-1 mr-4")}>
                      <Text style={tw("text-2xl font-bold text-gray-900 mb-2")}>
                        {outlet.name}
                      </Text>
                      {outlet.rating && (
                        <View style={tw("flex-row items-center mb-2")}>
                          <Text style={tw("text-gray-700 font-semibold text-base mr-2")}>
                            ⭐ {outlet.rating.toFixed(1)}
                          </Text>
                        </View>
                      )}
                      {outlet.address && (
                        <Text style={tw("text-gray-600 text-sm mb-3")}>
                          {outlet.address}
                        </Text>
                      )}
                    </View>
                    <TouchableOpacity
                      onPress={handleDirections}
                      style={styles.directionsButton}
                      activeOpacity={0.8}
                    >
                      <Text style={tw("text-white font-semibold text-sm")}>
                        Directions
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </>
            )}

            {categoriesWithItems.length > 0 && (
              <>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={tw("py-4 px-4")}
                  style={tw("-mx-4")}
                >
                  {categoriesWithItems.map((category) => {
                    const isActive = category.id === selectedCategoryId;
                    return (
                      <TouchableOpacity
                        key={category.id}
                        onPress={() => setSelectedCategoryId(category.id)}
                        style={[
                          styles.categoryPill,
                          isActive ? styles.categoryPillActive : styles.categoryPillInactive,
                        ]}
                        activeOpacity={0.7}
                      >
                        <Text
                          style={[
                            tw("font-semibold text-sm"),
                            isActive ? tw("text-white") : tw("text-gray-700"),
                          ]}
                        >
                          {category.name}
                        </Text>
                        {category.items && category.items.length > 0 && (
                          <Text
                            style={[
                              tw("text-xs ml-2"),
                              isActive ? tw("text-white opacity-80") : tw("text-gray-500"),
                            ]}
                          >
                            ({category.items.length})
                          </Text>
                        )}
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>

                {selectedCategory && selectedCategory.items && selectedCategory.items.length > 0 && (
                  <View style={tw("mt-2")}>
                    <Text style={tw("text-lg font-bold text-gray-900 mb-4")}>
                      {selectedCategory.name}
                    </Text>
                    {selectedCategory.items.map((item: MenuItem) => (
                      <TouchableOpacity
                        key={item.id}
                        style={styles.menuItem}
                        activeOpacity={0.7}
                      >
                        <View style={tw("flex-row")}>
                          {item.image_urls && item.image_urls[0] && (
                            <Image
                              source={{ uri: item.image_urls[0] }}
                              style={styles.menuItemImage}
                              resizeMode="cover"
                            />
                          )}
                          <View style={tw("flex-1 ml-3")}>
                            <View style={tw("flex-row justify-between items-start mb-1")}>
                              <Text style={tw("text-base font-semibold text-gray-900 flex-1")}>
                                {item.name}
                              </Text>
                              <Text style={tw("text-base font-bold text-gray-900 ml-2")}>
                                ₹{item.price.toFixed(2)}
                              </Text>
                            </View>
                            {item.description && (
                              <Text
                                style={tw("text-sm text-gray-600 mb-2")}
                                numberOfLines={2}
                              >
                                {item.description}
                              </Text>
                            )}
                            {!item.is_available && (
                              <View style={tw("bg-red-50 px-2 py-1 rounded self-start")}>
                                <Text style={tw("text-red-600 text-xs font-medium")}>
                                  Unavailable
                                </Text>
                              </View>
                            )}
                          </View>
                        </View>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                {selectedCategory && (!selectedCategory.items || selectedCategory.items.length === 0) && (
                  <View style={tw("py-12 items-center")}>
                    <Text style={tw("text-gray-500")}>No items in this category</Text>
                  </View>
                )}

                <TouchableOpacity
                  onPress={handleViewFullMenu}
                  style={styles.viewFullMenuButton}
                  activeOpacity={0.8}
                >
                  <Text style={tw("text-white font-semibold text-base")}>
                    View Full Menu
                  </Text>
                </TouchableOpacity>
              </>
            )}

            {categoriesWithItems.length === 0 && !loading && (
              <View style={tw("py-12 items-center")}>
                <Text style={tw("text-gray-500")}>No menu available</Text>
              </View>
            )}
          </View>
        </BottomSheetScrollView>
      )}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  bottomSheet: {
    zIndex: 9999,
  },
  bottomSheetBackground: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  handleIndicator: {
    backgroundColor: "#D1D5DB",
    width: 40,
    height: 4,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  outletImage: {
    width: "100%",
    height: 200,
    borderRadius: 16,
    marginBottom: 16,
  },
  directionsButton: {
    backgroundColor: "#3B82F6",
    borderRadius: 9999,
    paddingVertical: 10,
    paddingHorizontal: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryPill: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 9999,
    marginRight: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  categoryPillActive: {
    backgroundColor: "#6366F1",
  },
  categoryPillInactive: {
    backgroundColor: "#E5E7EB",
  },
  menuItem: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  menuItemImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
  },
  viewFullMenuButton: {
    backgroundColor: "#10B981",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: "center",
    marginTop: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});
