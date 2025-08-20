// app/screens/Signup.tsx
import { useRouter } from "expo-router";
import React, { useContext, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import CustomButton from "../../components/CustomButton";
import CustomTextInput from "../../components/CustomTextInput";
import { AuthContext } from "../../src/context/AuthContext";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const auth = useContext(AuthContext);
  const router = useRouter();

  const handleSignup = () => {
    if (!name || !email || !password) {
      Alert.alert("Validation Error", "Please fill in all fields");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      auth?.login({ name, email });
      setLoading(false);
      router.replace("/screens/profile"); // Navigate to profile after signup
    }, 1500);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#fff" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Signup</Text>

        <CustomTextInput
          placeholder="Full Name"
          value={name}
          onChangeText={setName}
          icon="person-outline"
        />

        <CustomTextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          icon="mail-outline"
        />

        <CustomTextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          icon="lock-closed-outline"
          secureTextEntry
        />

        <CustomButton title="Signup" onPress={handleSignup} loading={loading} />

        <TouchableOpacity
          onPress={() => router.push("/screens/login")}
          style={styles.loginLink}
        >
          <Text style={styles.loginText}>Already have an account? Login</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
  },
  loginLink: {
    marginTop: 15,
    alignSelf: "center",
  },
  loginText: {
    color: "#007bff",
    fontWeight: "500",
  },
});
