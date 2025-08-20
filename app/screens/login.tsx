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

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const auth = useContext(AuthContext);
  const router = useRouter();

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert("Validation Error", "Please enter both email and password");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      auth?.login({ email });
      setLoading(false);
      router.replace("/screens/profile"); 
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
        <Text style={styles.title}>Login</Text>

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

        <CustomButton title="Login" onPress={handleLogin} loading={loading} />

        <TouchableOpacity
          onPress={() => router.push("/screens/signup")}
          style={styles.signupLink}
        >
          <Text style={styles.signupText}>Don’t have an account? Sign up</Text>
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
  signupLink: {
    marginTop: 15,
    alignSelf: "center",
  },
  signupText: {
    color: "#007bff",
    fontWeight: "500",
  },
});
