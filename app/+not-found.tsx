import React from "react";
import { Link, Stack } from "expo-router";
import { View, Text, TouchableOpacity } from "react-native";
import { tw } from "@/utils/tw";

/**
 * 404 Not Found screen
 */
export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Oops! Not Found" }} />
      <View style={tw('flex-1 bg-white items-center justify-center px-6')}>
        <Text style={tw('text-2xl font-bold text-gray-900 mb-2')}>
          This screen doesn't exist.
        </Text>
        <Link href="/(customer)/home" asChild>
          <TouchableOpacity style={tw('bg-black rounded-full px-8 py-4 mt-4')}>
            <Text style={tw('text-white font-semibold')}>Go to Home</Text>
      </TouchableOpacity>
        </Link>
      </View>
    </>
  );
}
