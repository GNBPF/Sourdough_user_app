import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tw } from "@/utils/tw";

interface VendorListProps {
  vendors: any[];
  onVendorPress: (vendor: any) => void;
  activeCategory: "street" | "restaurant" | "theatre" | null;
}

export default function VendorList({
  vendors,
  onVendorPress,
  activeCategory,
}: VendorListProps) {
  const insets = useSafeAreaInsets();

  if (!activeCategory || vendors.length === 0) {
    return null;
  }

  const getCategoryLabel = () => {
    switch (activeCategory) {
      case "street":
        return "Street Food";
      case "restaurant":
        return "Restaurants";
      case "theatre":
        return "Theatres";
      default:
        return "";
    }
  };

  const getCategoryBadgeColor = () => {
    switch (activeCategory) {
      case "street":
        return "#FF9500"; // Orange
      case "restaurant":
        return "#007AFF"; // Blue
      case "theatre":
        return "#AF52DE"; // Purple
      default:
        return "#000000";
    }
  };

  const formatDistance = (distance?: number) => {
    if (!distance) return "";
    if (distance < 1) {
      return `${(distance * 1000).toFixed(0)} m away`;
    }
    return `${distance.toFixed(1)} km away`;
  };

  const formatReviewCount = (count: number) => {
    if (count >= 1000) {
      const thousands = (count / 1000).toFixed(1);
      return `${thousands.replace('.', ',')}k reviews`;
    }
    return `${count} reviews`;
  };

  const bottomPosition = Math.max(insets.bottom, 16) + 20 + 70 + 10;

  return (
    <View
      style={[
        styles.container,
        {
          bottom: bottomPosition,
          maxHeight: 350, // Limit height for scrolling
        },
      ]}
    >
      <View style={styles.headerContainer}>
        <Text style={tw('text-lg font-bold text-gray-900')}>
          {getCategoryLabel()} ({vendors.length})
        </Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {vendors.map((vendor) => (
          <TouchableOpacity
            key={vendor.id}
            onPress={() => onVendorPress(vendor)}
            style={styles.vendorCard}
            activeOpacity={0.8}
          >
            <Image
              source={{ uri: vendor.image || "https://via.placeholder.com/200" }}
              style={styles.vendorImage}
              resizeMode="cover"
            />
            <View style={tw('p-3')}>
              <Text
                style={tw('text-base font-bold text-gray-900 mb-1')}
                numberOfLines={1}
              >
                {vendor.name}
              </Text>
              <View style={tw('flex-row items-center mb-1')}>
                <Text style={tw('text-gray-700 font-semibold text-sm mr-2')}>
                  ⭐ {vendor.rating.toFixed(1)}
                </Text>
                <Text style={tw('text-gray-500 text-xs')}>
                  ({formatReviewCount(Object.keys(vendor.reviews || {}).length)})
                </Text>
              </View>
              {vendor.distance && (
                <Text style={tw('text-gray-500 text-xs mb-2')}>
                  {formatDistance(vendor.distance)}
                </Text>
              )}
              <View
                style={[
                  styles.categoryBadge,
                  { backgroundColor: getCategoryBadgeColor() },
                ]}
              >
                <Text style={tw('text-white text-xs font-semibold')}>
                  {getCategoryLabel()}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 0,
    right: 0,
    zIndex: 15,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  headerContainer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  vendorCard: {
    width: 200,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    marginRight: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: "hidden",
  },
  vendorImage: {
    width: "100%",
    height: 120,
    backgroundColor: "#F3F4F6",
  },
  categoryBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
});

