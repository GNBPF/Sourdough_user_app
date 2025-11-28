import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { tw } from "@/utils/tw";

/**
 * OTP verification screen
 * Auth disabled for now
 */
export default function OTPScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const phoneNumber = params.phone as string;

  const handleVerifyOTP = async () => {
    if (code.length !== 6) {
      Alert.alert("Error", "Please enter the 6-digit code");
      return;
    }

    // Auth disabled for now
    Alert.alert("Coming Soon", "OTP verification will be available soon");
  };

  return (
    <View style={tw('flex-1 bg-white px-6 justify-center')}>
      <TouchableOpacity
        onPress={() => router.back()}
        style={tw('absolute top-12 left-6 z-10')}
      >
        <Text style={tw('text-2xl text-gray-900')}>←</Text>
      </TouchableOpacity>

      <View style={tw('mb-8')}>
        <Text style={tw('text-3xl font-bold text-gray-900 mb-2')}>
          Enter Verification Code
        </Text>
        <Text style={tw('text-gray-600')}>
          We sent a 6-digit code to {phoneNumber || "your phone"}
        </Text>
      </View>

      <View style={tw('mb-6')}>
        <TextInput
          value={code}
          onChangeText={(text) => setCode(text.replace(/[^0-9]/g, ''))}
          placeholder="000000"
          keyboardType="number-pad"
          maxLength={6}
          style={[tw('border border-gray-300 rounded-xl px-4 py-4 text-2xl text-center font-semibold tracking-widest'), { borderWidth: 1 }]}
          autoFocus
        />
      </View>

      <TouchableOpacity
        onPress={handleVerifyOTP}
        disabled={loading || code.length !== 6}
        style={tw(code.length === 6 ? 'bg-black rounded-full px-8 py-4 items-center' : 'bg-gray-300 rounded-full px-8 py-4 items-center')}
      >
        <Text style={tw('text-white text-lg font-semibold')}>
          {loading ? "Verifying..." : "Verify"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
