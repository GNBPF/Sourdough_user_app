import { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { OutletService } from "@/services/outletService";
import { tw } from "@/utils/tw";

/**
 * Vendor Detail Screen - Full vendor information
 * Alternative to bottom sheet for detailed view
 */
export default function VendorDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [vendor, setVendor] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchVendor = async () => {
      try {
        const outlet = await OutletService.getOutletById(id);
        if (outlet) {
          setVendor({
            id: outlet.id,
            name: outlet.name,
            type: outlet.type,
            image: outlet.image_url || "https://via.placeholder.com/400",
            rating: outlet.rating || 0,
            reviews: {},
            openingHours: null,
            distance: undefined,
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

  // Render stars for rating
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Text key={i} style={tw('text-yellow-400 text-lg')}>
          ★
        </Text>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Text key="half" style={tw('text-yellow-400 text-lg')}>
          ☆
        </Text>
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Text key={`empty-${i}`} style={tw('text-gray-300 text-lg')}>
          ★
        </Text>
      );
    }

    return <View style={tw('flex-row')}>{stars}</View>;
  };

  return (
    <View style={tw('flex-1 bg-white')}>
      {/* Header */}
      <View style={tw('bg-white px-4 pt-12 pb-4 border-b border-gray-200')}>
        <TouchableOpacity onPress={() => router.back()} style={tw('mb-2')}>
          <Text style={tw('text-2xl')}>←</Text>
        </TouchableOpacity>
        <Text style={tw('text-2xl font-bold text-gray-900')}>{vendor.name}</Text>
      </View>

      <ScrollView>
        {/* Vendor Image */}
        <Image
          source={{ uri: vendor.image || "https://via.placeholder.com/400" }}
          style={tw('w-full h-64')}
          resizeMode="cover"
        />

        {/* Vendor Info */}
        <View style={tw('px-4 py-6')}>
          <View style={tw('flex-row items-center justify-between mb-4')}>
            <View style={tw('flex-1')}>
              <Text style={tw('text-2xl font-bold text-gray-900 mb-2')}>
                {vendor.name}
              </Text>
              <Text style={tw('text-gray-600 mb-2')}>
                {vendor.type === "street"
                  ? "Street Vendor"
                  : vendor.type === "restaurant"
                  ? "Restaurant"
                  : "Theatre"}
              </Text>
            </View>
            {vendor.distance && (
              <Text style={tw('text-gray-500')}>
                {vendor.distance.toFixed(1)} km
              </Text>
            )}
          </View>

          {/* Rating */}
          <View style={tw('flex-row items-center mb-6')}>
            {renderStars(vendor.rating)}
            <Text style={tw('ml-2 text-gray-700 font-semibold')}>
              {vendor.rating.toFixed(1)}
            </Text>
            <Text style={tw('ml-1 text-gray-500')}>
              ({Object.keys(vendor.reviews || {}).length} reviews)
            </Text>
          </View>

          {/* Opening Hours */}
          {vendor.openingHours && (
            <View style={tw('mb-6')}>
              <Text style={tw('text-lg font-bold text-gray-900 mb-2')}>
                Opening Hours
              </Text>
              <Text style={tw('text-gray-600')}>{vendor.openingHours}</Text>
            </View>
          )}

          {/* Action Buttons */}
          <View style={tw('flex-row gap-3 mb-6')}>
            <TouchableOpacity
              onPress={() => router.push(`/(customer)/menu/${vendor.id}`)}
              style={tw('flex-1 bg-gray-100 rounded-full py-4 items-center')}
            >
              <Text style={tw('text-gray-900 font-semibold text-lg')}>
                View Menu
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push(`/(customer)/menu/${vendor.id}`)}
              style={tw('flex-1 bg-black rounded-full py-4 items-center')}
            >
              <Text style={tw('text-white font-semibold text-lg')}>
                Order Now
              </Text>
            </TouchableOpacity>
          </View>

          {/* Reviews */}
          {Object.keys(vendor.reviews || {}).length > 0 && (
            <View style={tw('mb-6')}>
              <Text style={tw('text-lg font-bold text-gray-900 mb-4')}>
                Reviews
              </Text>
              {Object.values(vendor.reviews || {}).map((review, index) => (
                <View
                  key={index}
                  style={tw('bg-gray-50 rounded-xl p-4 mb-3')}
                >
                  <View style={tw('flex-row items-center mb-2')}>
                    <Text style={tw('font-semibold text-gray-900 mr-2')}>
                      {review.user}
                    </Text>
                    <View style={tw('flex-row')}>
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Text key={i} style={tw('text-yellow-400')}>
                          ★
                        </Text>
                      ))}
                    </View>
                  </View>
                  <Text style={tw('text-gray-600')}>{review.comment}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
