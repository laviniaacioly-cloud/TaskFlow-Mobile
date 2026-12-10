
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

import api, { mensagensDeErro } from "../api";
import { useAuth } from "../contextos/AuthContext";

export default function Tarefas() {
  const { usuario, logout } = useAuth();

  // Guarda as tarefas recebidas da API.
  const [tarefas, setTarefas] = useState([]);

  // Controla o carregamento da lista.
  const [carregando, setCarregando] = useState(true);

  // Guarda possíveis mensagens de erro.
  const [erro, setErro] = useState("");

  // Busca as tarefas do usuário na API.
  useEffect(() => {
    async function listarTarefas() {
      try {
        const resposta = await api.get("/tarefas");

        setTarefas(resposta.data);
      } catch (e) {
        setErro(mensagensDeErro(e).join("\n"));
      } finally {
        setCarregando(false);
      }
    }

    listarTarefas();
  }, []);

  // Transforma o nome da coluna em um texto mais amigável.
  function nomeColuna(coluna) {
    const nomes = {
      afazer: "A fazer",
      andamento: "Em andamento",
      concluido: "Concluída",
    };

    return nomes[coluna] || coluna;
  }

  // Monta cada card da lista de tarefas.

function renderizarTarefa({ item }) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressionado,
      ]}
      onPress={() =>
        router.push({
          pathname: "/tarefa/[id]",
          params: { id: String(item.id) },
        })
      }
    >
      <Text style={styles.textoTarefa}>
        {item.texto}
      </Text>

      <Text style={styles.abrir}>
        Toque para ver os detalhes →
      </Text>
    </Pressable>
  );
}

  return (
    <SafeAreaView style={styles.tela}>
      <View style={styles.conteudo}>
        <Text style={styles.titulo}>Minhas tarefas</Text>

        <Text style={styles.boasVindas}>
          Olá, {usuario?.nome}!
        </Text>

        {carregando && (
          <ActivityIndicator
            size="large"
            color="#C4B5FD"
          />
        )}

        {!carregando && erro !== "" && (
          <Text style={styles.erro}>{erro}</Text>
        )}

        {!carregando && erro === "" && (
          <Text style={styles.total}>
            Você tem {tarefas.length} tarefa(s).
          </Text>
        )}

        {!carregando && erro === "" && (
          <FlatList
            data={tarefas}
            keyExtractor={(item) => String(item.id)}
            renderItem={renderizarTarefa}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.lista}
            ListEmptyComponent={
              <Text style={styles.vazio}>
                Você ainda não possui tarefas.
              </Text>
            }
          />
        )}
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
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#C4B5FD",
    marginBottom: 8,
  },
  boasVindas: {
    fontSize: 16,
    color: "#FFFFFF",
    marginBottom: 20,
  },
  total: {
    fontSize: 15,
    color: "#C4B5FD",
    marginBottom: 16,
  },
  lista: {
    paddingBottom: 24,
  },
  card: {
    backgroundColor: "#17151F",
    borderWidth: 1,
    borderColor: "#49336B",
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
  },
  cardPressionado: {
    backgroundColor: "#292039",
  },
  textoTarefa: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
  },
  informacao: {
    color: "#C4B5FD",
    fontSize: 14,
    marginBottom: 10,
  },
  linha: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  prioridade: {
    color: "#FFFFFF",
    fontSize: 14,
  },
  indicadorPrioridade: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginLeft: 8,
  },
  status: {
    color: "#FFFFFF",
    fontSize: 14,
    marginBottom: 12,
  },
  abrir: {
    color: "#C4B5FD",
    fontSize: 13,
    fontWeight: "bold",
  },
  vazio: {
    color: "#C4B5FD",
    fontSize: 15,
    textAlign: "center",
    marginTop: 30,
  },
  erro: {
    color: "#F87171",
    fontSize: 14,
    marginBottom: 16,
  },
});
