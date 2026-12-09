import { StatusBar } from "expo-status-bar";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider, useAuth } from "./src/contextos/AuthContext";
import Login from "./src/telas/Login";
import Tarefas from "./src/telas/Tarefas";

// Escolhe a tela conforme o login
function Telas() {
  const { logado, carregando } = useAuth();

  if (carregando) {
    return (
      <View style={styles.carregando}>
        <ActivityIndicator size="large" color="#7C3AED" />
      </View>
    );
  }

  return logado ? <Tarefas /> : <Login />;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <Telas />
        <StatusBar style="light" />
      </AuthProvider>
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

  carregando: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000000",
  },
});
