import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Login from "./src/telas/Login";

export default function App() {
  return (
    <SafeAreaProvider>
      <Login />
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },

  logo: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#7C3AED",
  },

  subtitulo: {
    fontSize: 16,
    color: "#C4B5FD",
    marginBottom: 32,
  },

  card: {
    width: "100%",
    backgroundColor: "#17151F",
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: "#49336B",
  },

  cardTitulo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#C4B5FD",
    marginBottom: 4,
  },

  cardTexto: {
    fontSize: 15,
    color: "#FFFFFF",
  },
});
