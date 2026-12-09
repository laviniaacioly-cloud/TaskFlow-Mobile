import { useEffect, useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import api, { mensagensDeErro } from "../api";
import { useAuth } from "../contextos/AuthContext";

// Tela provisória: a lista de verdade chega nas próximas aulas

export default function Tarefas() {
  const { usuario, logout } = useAuth();
  const [total, setTotal] = useState(null);
  const [erro, setErro] = useState("");

  // Uma chamada protegida, só para provar que o token vai junto

  useEffect(() => {
    async function contarTarefas() {
      try {
        const resposta = await api.get("/tarefas");

        setTotal(resposta.data.length);
      } catch (e) {
        setErro(mensagensDeErro(e).join("\n"));
      }
    }

    contarTarefas();
  }, []);

  return (
    <SafeAreaView style={styles.tela}>
      <View style={styles.conteudo}>
        <Text style={styles.titulo}>Minhas tarefas</Text>
        <Text style={styles.texto}>Olá, {usuario?.nome}!</Text>
        {total === null && erro === "" && (
          <Text style={styles.texto}>Carregando...</Text>
        )}

        {total !== null && (
          <Text style={styles.texto}>Você tem {total} tarefa(s) na API.</Text>
        )}
        {erro !== "" && <Text style={styles.erro}>{erro}</Text>}
        {/* Botão para sair da conta */}
        {/* Botão para sair da conta */}
        <Pressable
          onPress={() =>
            Alert.alert("Sair", "Deseja mesmo sair?", [
              { text: "Cancelar", style: "cancel" },
              { text: "Sair", onPress: logout },
            ])
          }
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.botao,
            pressed && styles.botaoPressionado,
          ]}
        >
          <Text style={styles.textoBotao}>Sair</Text>
        </Pressable>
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
    justifyContent: "center",
    padding: 24,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#C4B5FD",
    marginBottom: 16,
  },
  texto: {
    fontSize: 16,
    color: "#FFFFFF",
    marginBottom: 8,
  },
  erro: {
    color: "#F87171",
    marginTop: 8,
  },
  botao: {
    backgroundColor: "#7C3AED",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 32,
  },
  botaoPressionado: {
    backgroundColor: "#6D28D9",
  },
  textoBotao: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
