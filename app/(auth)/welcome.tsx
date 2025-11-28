import { useState } from "react";
import { View, Text, TouchableOpacity, Alert, ScrollView, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { tw } from "@/utils/tw";

/**
 * Welcome screen - Starting page of authentication
 * Matches the design pattern with clean layout and social login options
 */
export default function WelcomeScreen() {
  const router = useRouter();
  const [googleLoading, setGoogleLoading] = useState(false);

  // Handle Google OAuth directly
  const handleGoogleSignIn = async () => {
    Alert.alert("Coming Soon", "Google sign-in will be available soon");
  };

  return (
    <View style={tw('flex-1 bg-white')}>
      <ScrollView 
        contentContainerStyle={[tw('px-6 pt-12 pb-8'), { flexGrow: 1 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header - Welcome to Sourdough */}
        <View style={tw('mb-8')}>
          <Text style={tw('text-3xl font-bold text-gray-900 text-center mb-2')}>
            Welcome to Sourdough
          </Text>
          <Text style={tw('text-lg text-gray-600 text-center')}>
            Discover amazing street food, restaurants & theatres
          </Text>
        </View>

        {/* Google Sign In Button - White with border */}
        <TouchableOpacity
          onPress={handleGoogleSignIn}
          disabled={googleLoading}
          style={tw('mb-4')}
          activeOpacity={0.8}
        >
          <View style={[tw('rounded-xl px-8 py-4 flex-row items-center justify-center border border-gray-300 bg-white'), styles.socialButton]}>
            {googleLoading ? (
              <ActivityIndicator color="#000" />
            ) : (
              <>
                <Text style={tw('text-xl mr-2')}>G</Text>
                <Text style={tw('text-gray-900 text-lg font-semibold')}>
                  Continue with Google
                </Text>
              </>
            )}
          </View>
        </TouchableOpacity>

        {/* Email Sign In Button - White with border */}
        <TouchableOpacity
          onPress={() => router.push("/(auth)/email")}
          style={tw('mb-4')}
          activeOpacity={0.8}
        >
          <View style={[tw('rounded-xl px-8 py-4 flex-row items-center justify-center border border-gray-300 bg-white'), styles.socialButton]}>
            <Text style={tw('text-xl mr-2')}>📧</Text>
            <Text style={tw('text-gray-900 text-lg font-semibold')}>
              Continue with Email
            </Text>
          </View>
        </TouchableOpacity>

        {/* Social Login Separator */}
        <View style={tw('flex-row items-center mb-6')}>
          <View style={tw('flex-1 h-px bg-gray-300')} />
          <Text style={tw('mx-4 text-gray-500')}>Or Login with</Text>
          <View style={tw('flex-1 h-px bg-gray-300')} />
        </View>

        {/* Social Login Buttons - Three circular buttons */}
        <View style={tw('flex-row justify-center gap-4 mb-6')}>
          {/* Facebook - Blue */}
          <TouchableOpacity
            onPress={() => {
              Alert.alert("Facebook Login", "Feature coming soon");
            }}
            style={[tw('w-14 h-14 rounded-full items-center justify-center'), styles.facebookButton]}
          >
            <Text style={tw('text-white font-bold text-xl')}>f</Text>
          </TouchableOpacity>

          {/* Google - White with border */}
          <TouchableOpacity
            onPress={handleGoogleSignIn}
            disabled={googleLoading}
            style={[tw('w-14 h-14 rounded-full items-center justify-center bg-white'), styles.googleButton]}
          >
            {googleLoading ? (
              <ActivityIndicator size="small" color="#000" />
            ) : (
              <Text style={tw('text-xl font-bold')}>G</Text>
            )}
          </TouchableOpacity>

          {/* Apple - Black */}
          <TouchableOpacity
            onPress={() => {
              Alert.alert("Apple Login", "Feature coming soon");
            }}
            style={[tw('w-14 h-14 rounded-full items-center justify-center'), styles.appleButton]}
          >
            <Text style={tw('text-white text-xl')}>🍎</Text>
          </TouchableOpacity>
        </View>

        {/* Footer - Centered at bottom */}
        <View style={tw('flex-row justify-center items-center mt-auto')}>
          <Text style={tw('text-gray-600')}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => router.push("/(auth)/sign-up")}>
            <Text style={tw('text-blue-600 font-semibold')}>Register Now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  socialButton: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  facebookButton: {
    backgroundColor: '#1877F2',
  },
  googleButton: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
  },
  appleButton: {
    backgroundColor: '#000000',
  },
});
