import { useState, useEffect, useRef } from "react";
import {
  View,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Text,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Outlet, OutletType } from "@/types/outlet";
import { OutletService } from "@/services/outletService";
import Header from "@/components/home/Header";
import SearchBar from "@/components/home/SearchBar";
import CategorySelector from "@/components/home/CategorySelector";
import VendorPopupCard from "@/components/home/VendorPopupCard";
import VendorList from "@/components/home/VendorList";
import { tw } from "@/utils/tw";

type CategoryType = "street" | "restaurant" | "theatre";

const MUMBAI_DEFAULT = {
  latitude: 19.0662,
  longitude: 72.8777,
};

function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function transformOutletToVendor(outlet: Outlet): any {
  return {
    id: outlet.id,
    name: outlet.name,
    type: outlet.type,
    latitude: outlet.latitude,
    longitude: outlet.longitude,
    image: outlet.image_url || "https://via.placeholder.com/400",
    rating: outlet.rating || 0,
    menu: {},
    reviews: {},
    distance: outlet.distance,
  };
}

export default function HomeMapScreen() {
  const mapRef = useRef<any>(null);
  const insets = useSafeAreaInsets();
  const [vendors, setVendors] = useState<{ [key: string]: any }>({});
  const [filteredVendors, setFilteredVendors] = useState<any[]>([]);
  const [selectedVendor, setSelectedVendor] = useState<any | null>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOutlets = async () => {
      try {
        const outlets = await OutletService.getAllOutlets();
        
        const outletsWithDistance = outlets.map((outlet) => ({
          ...outlet,
          distance: calculateDistance(
            MUMBAI_DEFAULT.latitude,
            MUMBAI_DEFAULT.longitude,
            outlet.latitude,
            outlet.longitude
          ),
        }));

        const vendorsMap = outletsWithDistance.reduce((acc, outlet) => {
          acc[outlet.id] = transformOutletToVendor(outlet);
          return acc;
        }, {} as { [key: string]: any });

        setVendors(vendorsMap);
        setLoading(false);
      } catch (error) {
        console.error("❌ Error fetching outlets:", error);
        Alert.alert(
          "Error",
          error instanceof Error ? error.message : "Failed to fetch outlets"
        );
        setVendors({});
        setLoading(false);
      }
    };

    fetchOutlets();

    const unsubscribe = OutletService.subscribeToOutlets(async (outlets) => {
      const outletsWithDistance = outlets.map((outlet) => ({
        ...outlet,
        distance: calculateDistance(
          MUMBAI_DEFAULT.latitude,
          MUMBAI_DEFAULT.longitude,
          outlet.latitude,
          outlet.longitude
        ),
      }));

      const vendorsMap = outletsWithDistance.reduce((acc, outlet) => {
        acc[outlet.id] = transformOutletToVendor(outlet);
        return acc;
      }, {} as { [key: string]: any });

      setVendors(vendorsMap);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    let filtered = Object.values(vendors);
    if (activeCategory) {
      filtered = filtered.filter((vendor) => vendor.type === activeCategory);
    }
    setFilteredVendors(filtered);
  }, [vendors, activeCategory]);

  const getMarkerColor = (type: OutletType) => {
    switch (type) {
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

  const getMarkerIcon = (type: OutletType) => {
    switch (type) {
      case "street":
        return "🍜";
      case "restaurant":
        return "🍴";
      case "theatre":
        return "🎬";
      default:
        return "📍";
    }
  };

  const handleMarkerPress = (vendor: any) => {
    setSelectedVendor(vendor);
  };

  const handleLocationPress = () => {
    if (mapRef.current) {
      mapRef.current.animateToRegion({
        ...MUMBAI_DEFAULT,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      });
    }
  };

  const handleZoomIn = () => {
    Alert.alert("Map Feature", "Full map functionality requires a development build.");
  };

  const handleZoomOut = () => {
    Alert.alert("Map Feature", "Full map functionality requires a development build.");
  };

  const handleVendorPopupClose = () => {
    setSelectedVendor(null);
  };

  if (loading) {
    return (
      <View style={tw('flex-1 bg-white items-center justify-center')}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return (
    <View style={tw('flex-1')}>
      <View style={[StyleSheet.absoluteFillObject, tw('bg-gray-100 items-center justify-center'), { zIndex: 0, pointerEvents: 'box-none' }]}>
        <Text style={tw('text-gray-500 text-center px-4')}>
          Map view requires a development build.{'\n'}
          Vendors are shown in the list below.
        </Text>
        {filteredVendors.map((vendor) => (
          <TouchableOpacity
            key={vendor.id}
            onPress={() => handleMarkerPress(vendor)}
            style={[
              tw('absolute'),
              {
                left: `${((vendor.longitude - MUMBAI_DEFAULT.longitude + 0.025) / 0.05) * 100}%`,
                top: `${((MUMBAI_DEFAULT.latitude - vendor.latitude + 0.025) / 0.05) * 100}%`,
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: getMarkerColor(vendor.type),
                borderWidth: 3,
                borderColor: '#fff',
                alignItems: 'center',
                justifyContent: 'center',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.3,
                shadowRadius: 4,
                elevation: 5,
              },
            ]}
          >
            <Text style={tw('text-white text-lg')}>
              {getMarkerIcon(vendor.type)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={[styles.headerWrapper, { paddingTop: insets.top, zIndex: 1000 }]}>
        <Header />
      </View>

      <SearchBar />

      <View style={[tw('absolute right-4 gap-2'), { top: insets.top + 120, zIndex: 30 }]}>
        <TouchableOpacity
          onPress={handleZoomIn}
          style={[styles.floatingButton, tw('bg-white rounded-full w-10 h-10 items-center justify-center')]}
        >
          <Text style={tw('text-gray-700 text-xl font-bold')}>+</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleZoomOut}
          style={[styles.floatingButton, tw('bg-white rounded-full w-10 h-10 items-center justify-center')]}
        >
          <Text style={tw('text-gray-700 text-xl font-bold')}>−</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleLocationPress}
          style={[styles.floatingButton, tw('bg-white rounded-full w-10 h-10 items-center justify-center')]}
        >
          <Text style={tw('text-gray-700 text-lg')}>📍</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => Alert.alert("Settings", "Settings coming soon")}
          style={[styles.floatingButton, tw('bg-white rounded-full w-10 h-10 items-center justify-center')]}
        >
          <Text style={tw('text-gray-700 text-lg')}>⚙️</Text>
        </TouchableOpacity>
      </View>

      <CategorySelector
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <VendorList
        vendors={filteredVendors}
        onVendorPress={handleMarkerPress}
        activeCategory={activeCategory}
      />

      <VendorPopupCard
        vendor={selectedVendor}
        onClose={handleVendorPopupClose}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  headerWrapper: {
    backgroundColor: '#FFFFFF',
    zIndex: 1000,
    position: 'relative',
  },
  floatingButton: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
});

