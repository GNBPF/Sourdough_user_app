import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { supabase } from "@/lib/supabase";
import { tw } from "@/utils/tw";

/**
 * LoginScreen
 * Email-only authentication using Supabase OTP
 */
export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const validateEmail = (): boolean => {
    if (!email.trim()) {
      Alert.alert("Error", "Please enter your email address");
      return false;
    }

    if (!email.includes("@")) {
      Alert.alert("Error", "Please enter a valid email address");
      return false;
    }

    return true;
  };

  const handleSendOTP = async () => {
    if (!validateEmail()) {
      return;
    }

    try {
      setLoading(true);

      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: {
          shouldCreateUser: true,
        },
      });

      if (error) {
        throw error;
      }

      console.log("✅ OTP sent to email:", email);
      router.push({
        pathname: "/(auth)/otp-verify",
        params: {
          email: email.trim(),
        },
      });
    } catch (error: any) {
      console.error("❌ Error sending OTP:", error);
      Alert.alert(
        "Error",
        error.message || "Failed to send OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={tw("flex-1 bg-white px-6 pt-12")}>
      <View style={tw("mb-8")}>
        <Text style={tw("text-3xl font-bold text-gray-900 mb-2")}>
          Welcome Back
        </Text>
        <Text style={tw("text-lg text-gray-600")}>
          Sign in to continue to Sourdough
        </Text>
      </View>

      <View style={tw("mb-6")}>
        <Text style={tw("text-gray-700 font-medium mb-2")}>
          Email Address
        </Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="your@email.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          style={styles.input}
          placeholderTextColor="#9CA3AF"
        />
      </View>

      <TouchableOpacity
        onPress={handleSendOTP}
        disabled={loading}
        style={[
          styles.sendButton,
          loading && styles.sendButtonDisabled,
        ]}
        activeOpacity={0.8}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={tw("text-white font-semibold text-lg")}>Send OTP</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: "#FFFFFF",
  },
  sendButton: {
    backgroundColor: "#6366F1",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    shadowColor: "#6366F1",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  sendButtonDisabled: {
    opacity: 0.6,
  },
});
