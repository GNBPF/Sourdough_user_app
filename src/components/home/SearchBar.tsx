import { TouchableOpacity, View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { tw } from "@/utils/tw";

export default function SearchBar() {
  const router = useRouter();

  return (
    <View style={[tw('px-4 pt-2 pb-3'), { zIndex: 25 }]}>
      <TouchableOpacity
        onPress={() => router.push("/(customer)/search")}
        style={[
          tw('bg-white rounded-full px-4 py-3 flex-row items-center'),
          styles.searchBar,
        ]}
        activeOpacity={0.7}
      >
        <Text style={tw('text-gray-400 text-lg mr-3')}>🔍</Text>
        <Text style={tw('text-gray-500 flex-1')}>
          Search street food, restaurants, theatre
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  searchBar: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});

