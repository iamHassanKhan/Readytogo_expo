import { Slot } from "expo-router";
import { StyleSheet, View } from "react-native";
import { ThemeProvider } from "../components/ThemeProvider";
import { AuthProvider } from "../src/context/AuthContext";

export default function RootLayout() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <View style={styles.container}>
          <Slot /> 
        </View>
      </ThemeProvider>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
});
