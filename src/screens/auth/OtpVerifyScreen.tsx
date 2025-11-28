import { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  StyleSheet,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { supabase } from "@/lib/supabase";
import { tw } from "@/utils/tw";

/**
 * OtpVerifyScreen
 * Verifies email OTP for authentication
 */
export default function OtpVerifyScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ email: string }>();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  const email = params.email || "";

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleOtpChange = (value: string, index: number) => {
    if (value.length > 1) {
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const otpString = otp.join("");
    if (otpString.length !== 6) {
      Alert.alert("Error", "Please enter the complete 6-digit OTP");
      return;
    }

    if (!email) {
      Alert.alert("Error", "Email not found. Please try logging in again.");
      router.replace("/(auth)/login");
      return;
    }

    try {
      setLoading(true);

      const { data, error } = await supabase.auth.verifyOtp({
        email,
        token: otpString,
        type: "email",
      });

      if (error) {
        throw error;
      }

      if (data.session) {
        console.log("✅ Email OTP verified, session created");
        router.replace("/(customer)/home");
      }
    } catch (error: any) {
      console.error("❌ Error verifying OTP:", error);
      Alert.alert(
        "Verification Failed",
        error.message || "Invalid OTP. Please try again."
      );
      setOtp(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!email) {
      Alert.alert("Error", "Email not found. Please try logging in again.");
      router.replace("/(auth)/login");
      return;
    }

    try {
      setResendLoading(true);

      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: "exp://127.0.0.1:8081",
        },
      });

      if (error) {
        throw error;
      }

      Alert.alert("Success", "OTP has been resent to your email");
      setOtp(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
    } catch (error: any) {
      console.error("❌ Error resending OTP:", error);
      Alert.alert("Error", error.message || "Failed to resend OTP");
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <View style={tw("flex-1 bg-white px-6 pt-12")}>
      <TouchableOpacity
        onPress={() => router.back()}
        style={tw("mb-8")}
        activeOpacity={0.7}
      >
        <Text style={tw("text-2xl")}>←</Text>
      </TouchableOpacity>

      <View style={tw("mb-8")}>
        <Text style={tw("text-3xl font-bold text-gray-900 mb-2")}>
          Verify OTP
        </Text>
        <Text style={tw("text-lg text-gray-600")}>
          Enter the 6-digit code sent to{"\n"}
          <Text style={tw("font-semibold")}>{email}</Text>
        </Text>
      </View>

      <View style={tw("mb-8")}>
        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => {
                inputRefs.current[index] = ref;
              }}
              value={digit}
              onChangeText={(value) => handleOtpChange(value, index)}
              onKeyPress={({ nativeEvent }) =>
                handleKeyPress(nativeEvent.key, index)
              }
              keyboardType="number-pad"
              maxLength={1}
              style={[
                styles.otpInput,
                digit && styles.otpInputFilled,
              ]}
              textAlign="center"
              selectTextOnFocus
            />
          ))}
        </View>
      </View>

      <TouchableOpacity
        onPress={handleVerify}
        disabled={loading || otp.join("").length !== 6}
        style={[
          styles.verifyButton,
          (loading || otp.join("").length !== 6) && styles.verifyButtonDisabled,
        ]}
        activeOpacity={0.8}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={tw("text-white font-semibold text-lg")}>Verify</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleResend}
        disabled={resendLoading}
        style={tw("mt-6 items-center")}
        activeOpacity={0.7}
      >
        {resendLoading ? (
          <ActivityIndicator color="#6366F1" />
        ) : (
          <Text style={tw("text-blue-600 font-medium")}>Resend OTP</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  otpInput: {
    flex: 1,
    height: 56,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    fontSize: 24,
    fontWeight: "bold",
    backgroundColor: "#FFFFFF",
  },
  otpInputFilled: {
    borderColor: "#6366F1",
    backgroundColor: "#F3F4F6",
  },
  verifyButton: {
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
  verifyButtonDisabled: {
    opacity: 0.6,
  },
});
