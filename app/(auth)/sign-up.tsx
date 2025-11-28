import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { tw } from "@/utils/tw";

export default function SignUpScreen() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Simple validators
  const isValidEmail = (e: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

  const isValidUsername = (u: string) =>
    /^[a-zA-Z0-9_-]{3,20}$/.test(u);

  // -------------------------
  // SIGN UP (disabled for now)
  // -------------------------
  const handleSignUp = async () => {
    const trimmedUsername = username.trim();
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();
    const trimmedConfirm = confirmPassword.trim();

    if (!trimmedUsername || !trimmedEmail || !trimmedPassword) {
      Alert.alert("Error", "Please fill in all required fields");
      return;
    }

    if (!isValidUsername(trimmedUsername)) {
      Alert.alert(
        "Invalid Username",
        "Username must be 3-20 characters and contain only letters, numbers, underscores, or hyphens"
      );
      return;
    }

    if (!isValidEmail(trimmedEmail)) {
      Alert.alert("Invalid Email", "Please enter a valid email address");
      return;
    }

    if (trimmedPassword !== trimmedConfirm) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }

    if (trimmedPassword.length < 8) {
      Alert.alert("Error", "Password must be at least 8 characters long");
      return;
    }

    // Auth disabled for now - redirect to home
    Alert.alert("Coming Soon", "Authentication will be available soon. Redirecting to home...");
    router.replace("/(customer)/home");
  };

  // -------------------------
  // GOOGLE SIGN-IN
  // -------------------------
  const handleGoogleSignIn = async () => {
    Alert.alert("Coming Soon", "Google sign-in will be available soon");
  };

  // -------------------------
  // RENDER
  // -------------------------
  return (
    <ScrollView style={tw("flex-1 bg-white")} contentContainerStyle={tw("flex-grow")}>
      <View style={tw("flex-1 px-6 pt-12 pb-8")}>
        <TouchableOpacity onPress={() => router.back()} style={tw("mb-8")}>
          <Text style={tw("text-2xl")}>←</Text>
        </TouchableOpacity>

        <View style={tw("mb-8")}>
          <Text style={tw("text-3xl font-bold text-gray-900 text-center mb-2")}>Create Account</Text>
          <Text style={tw("text-lg text-gray-600 text-center")}>Join Sourdough and start exploring</Text>
        </View>

        <View style={tw("mb-4")}>
          <TextInput
            value={username}
            onChangeText={(t) => {
              const cleaned = t.replace(/[^a-zA-Z0-9_-]/g, "");
              if (cleaned.length <= 20) setUsername(cleaned);
            }}
            placeholder="Username (3-20 characters)"
            autoCapitalize="none"
            style={[tw("border border-gray-300 rounded-xl px-4 py-4 text-lg bg-white"), { borderWidth: 1 }]}
            placeholderTextColor="#9CA3AF"
          />
          <Text style={tw("text-xs text-gray-500 mt-1")}>Letters, numbers, underscores, and hyphens only</Text>
        </View>

        <View style={tw("mb-4")}>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="off"
            textContentType="emailAddress"
            style={[tw("border border-gray-300 rounded-xl px-4 py-4 text-lg bg-white"), { borderWidth: 1 }]}
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <View style={tw("mb-4")}>
          <View style={tw("relative")}>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoComplete="password-new"
              style={[tw("border border-gray-300 rounded-xl px-4 py-4 text-lg bg-white pr-12"), { borderWidth: 1 }]}
              placeholderTextColor="#9CA3AF"
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={tw("absolute right-4 top-4")}>
              <Text style={tw("text-gray-600 text-lg")}>{showPassword ? "👁️" : "👁️‍🗨️"}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={tw("mb-4")}>
          <TextInput
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Confirm password"
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            autoComplete="password-new"
            style={[tw("border border-gray-300 rounded-xl px-4 py-4 text-lg bg-white"), { borderWidth: 1 }]}
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <TouchableOpacity onPress={handleSignUp} disabled={loading} style={tw("mb-6")} activeOpacity={0.8}>
          <View
            style={[
              tw("rounded-xl py-4 items-center"),
              {
                backgroundColor: "#FF9500",
                shadowColor: "#FF9500",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 5,
              },
            ]}
          >
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={tw("text-white font-semibold text-lg")}>Agree and Register</Text>}
          </View>
        </TouchableOpacity>

        <View style={tw("flex-row items-center mb-6")}>
          <View style={tw("flex-1 h-px bg-gray-300")} />
          <Text style={tw("mx-4 text-gray-500")}>Or Login with</Text>
          <View style={tw("flex-1 h-px bg-gray-300")} />
        </View>

        <View style={tw("flex-row justify-center gap-4 mb-6")}>
          <TouchableOpacity
            onPress={() => Alert.alert("Facebook Login", "Coming soon")}
            style={[tw("w-14 h-14 rounded-full items-center justify-center"), { backgroundColor: "#1877F2" }]}
          >
            <Text style={tw("text-white font-bold text-xl")}>f</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleGoogleSignIn}
            disabled={googleLoading}
            style={[tw("w-14 h-14 rounded-full items-center justify-center border border-gray-300 bg-white"), { borderWidth: 1 }]}
          >
            {googleLoading ? <ActivityIndicator size="small" /> : <Text style={tw("text-xl font-bold")}>G</Text>}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => Alert.alert("Apple Login", "Coming soon")}
            style={[tw("w-14 h-14 rounded-full items-center justify-center"), { backgroundColor: "#000" }]}
          >
            <Text style={tw("text-white text-xl")}>🍎</Text>
          </TouchableOpacity>
        </View>

        <View style={tw("flex-row justify-center items-center mt-auto")}>
          <Text style={tw("text-gray-600")}>Already have an account? </Text>
          <TouchableOpacity onPress={() => router.push("/(auth)/email")}>
            <Text style={tw("text-blue-600 font-semibold")}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
