import { View, Text, TouchableOpacity } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { tw } from "@/utils/tw";

/**
 * Street Food Detail Screen (Empty for now)
 * Will be implemented later
 */
export default function StreetFoodDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View style={tw('flex-1 bg-white')}>
      {/* Back Button */}
      <TouchableOpacity
        onPress={() => router.back()}
        style={tw('absolute top-12 left-6 z-10')}
      >
        <Text style={tw('text-2xl text-gray-900')}>←</Text>
      </TouchableOpacity>

      <View style={tw('flex-1 items-center justify-center')}>
        <Text style={tw('text-gray-500 text-lg')}>Street Food Detail</Text>
        <Text style={tw('text-gray-400 text-sm mt-2')}>ID: {id}</Text>
        <Text style={tw('text-gray-400 text-sm mt-2')}>Coming soon...</Text>
      </View>
    </View>
  );
}

