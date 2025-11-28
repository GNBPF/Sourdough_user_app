import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tw } from "@/utils/tw";

type CategoryType = "street" | "restaurant" | "theatre";

interface CategorySelectorProps {
  activeCategory: CategoryType | null;
  onCategoryChange: (category: CategoryType | null) => void;
}

export default function CategorySelector({
  activeCategory,
  onCategoryChange,
}: CategorySelectorProps) {
  const insets = useSafeAreaInsets();
  const categories: { type: CategoryType; label: string; icon: string }[] = [
    { type: "street", label: "Street Food", icon: "🍜" },
    { type: "restaurant", label: "Restaurants", icon: "🍴" },
    { type: "theatre", label: "Theatres", icon: "🎬" },
  ];

  const bottomPosition = Math.max(insets.bottom, 16) + 20;

  return (
    <View style={[styles.container, { bottom: bottomPosition, left: 0, right: 0, paddingHorizontal: 16 }]}>
      <View style={[styles.popupContainer, tw('flex-row justify-center gap-3 px-4'), { paddingVertical: 12 }]}>
        {categories.map((category) => {
          const isActive = activeCategory === category.type;
          return (
            <TouchableOpacity
              key={category.type}
              onPress={() => onCategoryChange(isActive ? null : category.type)}
              style={[
                tw('px-4 rounded-full flex-row items-center'),
                { paddingVertical: 10 },
                isActive 
                  ? [styles.activeButton, { backgroundColor: "#FF9500" }]
                  : [styles.inactiveButton, { backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#D1D5DB" }],
              ]}
              activeOpacity={0.7}
            >
              <Text style={tw('text-base mr-2')}>{category.icon}</Text>
              <Text
                style={[
                  tw('font-semibold text-sm'),
                  isActive ? tw('text-white') : tw('text-gray-700'),
                ]}
              >
                {category.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    zIndex: 20,
  },
  popupContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  activeButton: {
    shadowColor: "#FF9500",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  inactiveButton: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
});

