// app/screens/Profile.tsx
import { useRouter } from "expo-router";
import React, { useContext } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import CustomButton from "../../components/CustomButton";
import { AuthContext } from "../../src/context/AuthContext";

export default function Profile() {
  const auth = useContext(AuthContext);
  const router = useRouter();

  const handleLogout = () => {
    auth?.logout();
    router.replace("/screens/login"); // Navigate to login after logout
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#fff" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Profile</Text>

        {auth?.user ? (
          <View style={styles.infoContainer}>
            {auth.user.name && (
              <Text style={styles.text}>Name: {auth.user.name}</Text>
            )}
            {auth.user.email && (
              <Text style={styles.text}>Email: {auth.user.email}</Text>
            )}
          </View>
        ) : (
          <Text style={styles.text}>No user logged in.</Text>
        )}

        <CustomButton title="Logout" onPress={handleLogout} />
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
  infoContainer: {
    marginBottom: 20,
  },
  text: {
    fontSize: 18,
    marginVertical: 5,
  },
});
