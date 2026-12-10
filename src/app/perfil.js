
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, useRouter } from "expo-router";
import { useAuth } from "../contextos/AuthContext";

export default function Perfil() {
  const { usuario, logout } = useAuth();
  const router = useRouter();

  // Confirma antes de sair da conta.
  function sair() {
    Alert.alert("Sair", "Deseja mesmo sair da conta?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Sair", onPress: logout },
    ]);
  }

  return (
    <SafeAreaView style={styles.tela}>
      <View style={styles.conteudo}>
        <Text style={styles.titulo}>Meu perfil</Text>

        <View style={styles.cartao}>
          <Text style={styles.rotulo}>Nome</Text>
          <Text style={styles.texto}>
            {usuario?.nome || "Não informado"}
          </Text>

          <Text style={styles.rotulo}>E-mail</Text>
          <Text style={styles.texto}>
            {usuario?.email || "Não informado"}
          </Text>
        </View>

        {/* Botão para voltar à lista de tarefas */}
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.botao,
            pressed && styles.botaoPressionado,
          ]}
        >
          <Text style={styles.textoBotao}>Minhas tarefas</Text>
        </Pressable>

        {/* Botão para sair da conta */}
        <Pressable
          onPress={sair}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.botao,
            pressed && styles.botaoPressionado,
          ]}
        >
          <Text style={styles.textoBotao}>Sair da conta</Text>
        </Pressable>

        {/* Link para a tela Sobre */}
        <Link href="/sobre" style={styles.linkSobre}>
          Sobre o app
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#000000",
  },
  conteudo: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#C4B5FD",
    marginBottom: 24,
  },
  cartao: {
    backgroundColor: "#17151F",
    borderWidth: 1,
    borderColor: "#49336B",
    borderRadius: 12,
    padding: 20,
  },
  rotulo: {
    color: "#C4B5FD",
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 6,
  },
  texto: {
    color: "#FFFFFF",
    fontSize: 16,
    marginBottom: 20,
  },
  botao: {
    backgroundColor: "#7C3AED",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 28,
  },
  botaoPressionado: {
    backgroundColor: "#6D28D9",
  },
  textoBotao: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  linkSobre: {
    color: "#C4B5FD",
    fontSize: 15,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 16,
  },
});
