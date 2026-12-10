import { Link, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider, useAuth } from "../contextos/AuthContext";

// Define as telas disponíveis conforme o login.
function Rotas() {
  const { logado, carregando } = useAuth();

  // Aguarda a verificação do login salvo no celular.
  if (carregando) {
    return (
      <View style={styles.carregando}>
        <ActivityIndicator size="large" color="#7C3AED" />
      </View>
    );
  }

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#17151F",
        },
        headerTintColor: "#C4B5FD",
        headerTitleStyle: {
          fontWeight: "bold",
        },
        contentStyle: {
          backgroundColor: "#000000",
        },
      }}
    >
      {/* Telas disponíveis somente quando o usuário está logado. */}
      <Stack.Protected guard={logado}>
        <Stack.Screen
          name="index"
          options={{
            title: "Minhas tarefas",
            headerRight: () => (
              <Link href="/perfil" style={styles.linkPerfil}>
                Perfil
              </Link>
            ),
          }}
        />

        <Stack.Screen name="tarefa/[id]" />

        <Stack.Screen name="perfil" options={{ title: "Perfil" }} />

        <Stack.Screen name="sobre" options={{ title: "Sobre o app" }} />
      </Stack.Protected>

      {/* Login disponível somente quando não está logado. */}
      <Stack.Protected guard={!logado}>
        <Stack.Screen name="login" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <Rotas />
        <StatusBar style="light" />
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  carregando: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000000",
  },

  linkPerfil: {
    color: "#C4B5FD",
    fontSize: 16,
    fontWeight: "bold",
  },
});
