import { View, Text } from "react-native";
import { tw } from "@/utils/tw";

interface RatingStarsProps {
  rating: number;
  size?: number;
  showNumber?: boolean;
}

/**
 * Rating Stars Component
 * Displays star rating with visual stars
 */
export default function RatingStars({
  rating,
  size = 18,
  showNumber = false,
}: RatingStarsProps) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - Math.ceil(rating);

  return (
    <View style={tw('flex-row items-center')}>
      {Array.from({ length: fullStars }).map((_, i) => (
        <Text key={i} style={[tw('text-yellow-400'), { fontSize: size }]}>
          ★
        </Text>
      ))}
      {hasHalfStar && (
        <Text key="half" style={[tw('text-yellow-400'), { fontSize: size }]}>
          ☆
        </Text>
      )}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <Text
          key={`empty-${i}`}
          style={[tw('text-gray-300'), { fontSize: size }]}
        >
          ★
        </Text>
      ))}
      {showNumber && (
        <Text style={tw('ml-2 text-gray-700 font-semibold')}>
          {rating.toFixed(1)}
        </Text>
      )}
    </View>
  );
}
