import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Modal, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tw } from "@/utils/tw";
import { supabase } from "@/lib/supabase";

/**
 * Header Component for Home Screen
 * Displays LocalFinds logo and user profile menu
 */
export default function Header() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = async () => {
    setShowMenu(false);
    try {
      await supabase.auth.signOut();
      router.replace("/(auth)/login");
    } catch (error) {
      console.error("Logout error:", error);
      router.replace("/(auth)/login");
    }
  };

  const menuItems = [
    {
      label: "My Orders",
      icon: "📦",
      onPress: () => {
        setShowMenu(false);
        router.push("/(customer)/orders");
      },
    },
    {
      label: "My Profile",
      icon: "👤",
      onPress: () => {
        setShowMenu(false);
        router.push("/(customer)/settings");
      },
    },
    {
      label: "Saved Places",
      icon: "❤️",
      onPress: () => {
        setShowMenu(false);
        router.push("/(customer)/saved");
      },
    },
    {
      label: "Help & Support",
      icon: "💬",
      onPress: () => {
        setShowMenu(false);
        router.push("/(customer)/support");
      },
    },
    {
      label: "Logout",
      icon: "🚪",
      onPress: handleLogout,
      isDestructive: true,
    },
  ];

  return (
    <View style={styles.container}>
      <View style={[tw("flex-row justify-between items-center px-4 py-3"), styles.header]}>
        <Text style={tw("text-2xl font-bold text-gray-900")}>LocalFinds</Text>
        <TouchableOpacity
          onPress={() => setShowMenu(true)}
          style={styles.profileButton}
          activeOpacity={0.7}
        >
          <Text style={tw("text-gray-700 text-lg font-semibold")}>U</Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={showMenu}
        transparent
        animationType="fade"
        onRequestClose={() => setShowMenu(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowMenu(false)}
        >
          <View
            style={[
              styles.menuContainer,
              {
                top: insets.top + 60,
                right: 16,
              },
            ]}
            onStartShouldSetResponder={() => true}
          >
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={item.onPress}
                style={[
                  styles.menuItem,
                  index === menuItems.length - 1 && styles.menuItemLast,
                ]}
                activeOpacity={0.7}
              >
                <Text style={tw("text-2xl mr-3")}>{item.icon}</Text>
                <Text
                  style={[
                    tw("text-gray-900 text-base flex-1"),
                    item.isDestructive && tw("text-red-600"),
                  ]}
                >
                  {item.label}
                </Text>
                <Text style={tw("text-gray-400 text-lg")}>›</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    zIndex: 1000,
    elevation: 1000,
  },
  header: {
    backgroundColor: "#FFFFFF",
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
  },
  menuContainer: {
    position: "absolute",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    minWidth: 200,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
});
