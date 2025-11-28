import { useState, useRef } from "react";
import { View, Text, TouchableOpacity, ScrollView, Dimensions } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { tw } from "@/utils/tw";

const { width } = Dimensions.get('window');

/**
 * Onboarding Screen - Multi-slide introduction
 * Matches exact design with orange accents and bilingual text
 */
export default function OnboardingScreen() {
  const router = useRouter();
  const scrollViewRef = useRef<ScrollView>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      icon: "🔷", // Four squares icon (using emoji as placeholder)
      title: "Everything you need, all in one place.",
      titleHindi: "आपको जो कुछ भी चाहिए, सब कुछ एक जगह पर।",
      buttonText: "Next",
    },
    {
      icon: "🌱", // Plant icon
      title: "We're always adding more for you!",
      titleHindi: "हम आपके लिए हमेशा और अधिक जोड़ रहे हैं!",
      buttonText: "Continue",
    },
    {
      icon: "⭐", // Star/hub icon
      title: "Your ultimate hub for everything digital.",
      titleHindi: "हर चीज़ के लिए आपका अंतिम हब।",
      subtitle: "Everything you need, all in one place.",
      buttonText: "Continue",
    },
  ];

  const handleScroll = (event: any) => {
    const slideIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentSlide(slideIndex);
  };

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      const nextSlide = currentSlide + 1;
      scrollViewRef.current?.scrollTo({ x: nextSlide * width, animated: true });
      setCurrentSlide(nextSlide);
    } else {
      handleComplete();
    }
  };

  const handleSkip = () => {
    handleComplete();
  };

  const handleComplete = async () => {
    try {
      await AsyncStorage.setItem("has_onboarded", "true");
      console.log("✅ Onboarding completed, navigating to login");
      router.replace("/(auth)/login");
    } catch (error) {
      console.error("❌ Error saving onboarding status:", error);
      router.replace("/(auth)/login");
    }
  };

  return (
    <View style={tw('flex-1 bg-gray-50')}>
      {/* Skip Button - Top Right */}
      <TouchableOpacity
        onPress={handleSkip}
        style={tw('absolute top-12 right-6 z-10')}
      >
        <Text style={tw('text-gray-600 font-medium')}>
          Skip {currentSlide === slides.length - 1 ? '' : 'छोड़ें'}
        </Text>
      </TouchableOpacity>

      {/* Slides */}
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={tw('flex-1')}
      >
        {slides.map((slide, index) => (
          <View
            key={index}
            style={[tw('flex-1 items-center justify-center px-8'), { width }]}
          >
            {/* Icon in Orange Circle */}
            <View
              style={[
                tw('items-center justify-center mb-8'),
                {
                  width: 120,
                  height: 120,
                  borderRadius: 60,
                  backgroundColor: '#FFF4E6', // Light orange background
                },
              ]}
            >
              <Text style={tw('text-6xl')}>{slide.icon}</Text>
            </View>

            {/* Main Title (English) */}
            <Text
              style={[
                tw('text-2xl font-bold text-center mb-4'),
                { color: '#1F2937', lineHeight: 32 },
              ]}
            >
              {slide.title}
            </Text>

            {/* Hindi Title */}
            <Text
              style={[
                tw('text-lg text-center mb-4'),
                { color: '#4B5563', lineHeight: 26 },
              ]}
            >
              {slide.titleHindi}
            </Text>

            {/* Subtitle (only on last slide) */}
            {slide.subtitle && (
              <Text
                style={[
                  tw('text-base text-center mt-2'),
                  { color: '#9CA3AF', lineHeight: 22 },
                ]}
              >
                {slide.subtitle}
              </Text>
            )}
          </View>
        ))}
      </ScrollView>

      {/* Navigation Dots */}
      <View style={tw('flex-row justify-center mb-6')}>
        {slides.map((_, index) => (
          <View
            key={index}
            style={[
              tw('rounded-full mx-1'),
              {
                width: currentSlide === index ? 24 : 8,
                height: 8,
                backgroundColor: currentSlide === index ? '#FF9500' : '#D1D5DB',
              },
            ]}
          />
        ))}
      </View>

      {/* Action Button */}
      <View style={tw('px-6 pb-8')}>
        <TouchableOpacity
          onPress={handleNext}
          style={[
            tw('rounded-full py-4 items-center'),
            {
              backgroundColor: '#FF9500', // Orange button
              shadowColor: '#FF9500',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 5,
            },
          ]}
        >
          <Text style={tw('text-white font-semibold text-lg')}>
            {slides[currentSlide].buttonText}
          </Text>
        </TouchableOpacity>

        {/* Skip Link on Last Slide */}
        {currentSlide === slides.length - 1 && (
          <TouchableOpacity
            onPress={handleSkip}
            style={tw('items-center mt-4')}
          >
            <Text style={tw('text-gray-500 text-sm')}>Skip</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
