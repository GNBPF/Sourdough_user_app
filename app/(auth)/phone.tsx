import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { useRouter } from "expo-router";
import { tw } from "@/utils/tw";

/**
 * Phone number input screen
 * Auth disabled for now
 */
export default function PhoneScreen() {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendOTP = async () => {
    if (!phoneNumber.trim()) {
      Alert.alert("Error", "Please enter your phone number");
      return;
    }

    if (phoneNumber.length !== 10) {
      Alert.alert("Invalid Phone Number", "Please enter a valid 10-digit mobile number");
      return;
    }

    // Auth disabled for now
    Alert.alert("Coming Soon", "Phone authentication will be available soon");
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
          Enter Your Phone Number
        </Text>
        <Text style={tw('text-gray-600')}>
          We'll send you a verification code via SMS
        </Text>
      </View>

      <View style={tw('mb-6')}>
        <View style={tw('flex-row items-center')}>
          <View style={[
            tw('border border-gray-300 rounded-l-xl px-4 py-4 bg-gray-50 items-center justify-center'),
            { borderWidth: 1, borderRightWidth: 0 }
          ]}>
            <Text style={tw('text-gray-700 font-semibold text-lg')}>+91</Text>
          </View>
          <TextInput
            value={phoneNumber}
            onChangeText={(text) => {
              const cleaned = text.replace(/[^0-9]/g, '');
              if (cleaned.length <= 10) {
                setPhoneNumber(cleaned);
              }
            }}
            placeholder="9876543210"
            keyboardType="phone-pad"
            maxLength={10}
            style={[
              tw('flex-1 border border-gray-300 rounded-r-xl px-4 py-4 text-lg'),
              { borderWidth: 1, borderLeftWidth: 0 }
            ]}
            placeholderTextColor="#9CA3AF"
            autoFocus
          />
        </View>
        <Text style={tw('text-xs text-gray-500 mt-1')}>
          Enter your 10-digit mobile number
        </Text>
      </View>

      <TouchableOpacity
        onPress={handleSendOTP}
        disabled={loading || phoneNumber.length !== 10}
        style={tw(phoneNumber.length === 10 ? 'bg-black rounded-full px-8 py-4 items-center' : 'bg-gray-300 rounded-full px-8 py-4 items-center')}
      >
        <Text style={tw('text-white text-lg font-semibold')}>
          {loading ? "Sending..." : "Send OTP"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
