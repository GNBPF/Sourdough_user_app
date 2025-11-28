import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator, ScrollView, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { tw } from "@/utils/tw";

/**
 * Email/Password sign in screen
 * Matches exact design with gradient button and social login
 */
export default function EmailSignInScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  // Email validation
  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSignIn = async () => {
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      Alert.alert("Error", "Please enter both email and password");
      return;
    }

    if (!isValidEmail(trimmedEmail)) {
      Alert.alert("Invalid Email", "Please enter a valid email address");
      return;
    }

    if (trimmedPassword.length < 8) {
      Alert.alert("Invalid Password", "Password must be at least 8 characters");
      return;
    }

    // Auth disabled for now - redirect to home
    Alert.alert("Coming Soon", "Authentication will be available soon. Redirecting to home...");
    router.replace("/(customer)/home");
  };

  const handleGoogleSignIn = async () => {
    Alert.alert("Coming Soon", "Google sign-in will be available soon");
  };

  return (
    <View style={tw('flex-1 bg-white')}>
      <ScrollView 
        contentContainerStyle={[tw('px-6 pt-12 pb-8'), { flexGrow: 1 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Back Button - Top Left */}
        <TouchableOpacity
          onPress={() => router.back()}
          style={tw('mb-8')}
        >
          <Text style={tw('text-2xl text-gray-900')}>←</Text>
        </TouchableOpacity>

        {/* Header - Two lines, centered, bold */}
        <View style={tw('mb-8')}>
          <Text style={tw('text-3xl font-bold text-gray-900 text-center mb-2')}>
            Welcome back!
          </Text>
          <Text style={tw('text-3xl font-bold text-gray-900 text-center')}>
            Glad to see you, Again!
          </Text>
        </View>

        {/* Email Input Field */}
        <View style={tw('mb-4')}>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            style={[
              tw('rounded-xl px-4 py-4 text-lg bg-white'),
              styles.input,
            ]}
            placeholderTextColor="#9CA3AF"
          />
        </View>

        {/* Password Input Field with Eye Icon */}
        <View style={tw('mb-2')}>
          <View style={tw('relative')}>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoComplete="password"
              style={[
                tw('rounded-xl px-4 py-4 text-lg bg-white pr-12'),
                styles.input,
              ]}
              placeholderTextColor="#9CA3AF"
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={tw('absolute right-4 top-4')}
            >
              <Text style={tw('text-gray-600 text-lg')}>
                {showPassword ? "👁️" : "👁️‍🗨️"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Forgot Password - Right Aligned */}
        <TouchableOpacity
          onPress={() => {
            Alert.alert("Forgot Password", "Feature coming soon");
          }}
          style={tw('items-end mb-6')}
        >
          <Text style={tw('text-blue-600 font-medium')}>Forgot Password?</Text>
        </TouchableOpacity>

        {/* Login Button - Orange Gradient */}
        <TouchableOpacity
          onPress={handleSignIn}
          disabled={loading}
          style={tw('mb-6')}
          activeOpacity={0.8}
        >
          <View style={[tw('rounded-xl py-4 items-center'), styles.loginButton]}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={tw('text-white font-semibold text-lg')}>Login</Text>
            )}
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
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
  },
  loginButton: {
    backgroundColor: '#FF9500', // Orange gradient color
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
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
