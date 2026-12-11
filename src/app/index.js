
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
import { Link, router } from "expo-router";

import api, { mensagensDeErro } from "../api";
import { useAuth } from "../contextos/AuthContext";
import CartaoTarefa from "../componentes/CartaoTarefa";

export default function Tarefas() {
  const { usuario, logout } = useAuth();

  // Guarda as tarefas recebidas da API.
  const [tarefas, setTarefas] = useState([]);

  // Controla o carregamento da lista.
  const [carregando, setCarregando] = useState(true);

  // Guarda possíveis mensagens de erro.
  const [erro, setErro] = useState("");

  // Controla a atualização da lista ao puxar a tela.
  const [atualizando, setAtualizando] = useState(false);

  // Conta quantas tarefas ainda não foram concluídas.
  const pendentes = tarefas.filter(
    (tarefa) => !tarefa.concluida_em
  ).length;

  // Busca as tarefas na API.
  async function carregarTarefas() {
    try {
      setErro("");

      const resposta = await api.get("/tarefas");
      setTarefas(resposta.data);
    } catch (e) {
      setErro(mensagensDeErro(e).join("\n"));
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  }

  // Busca as tarefas quando a tela é aberta.
  useEffect(() => {
    carregarTarefas();
  }, []);

  // Atualiza a lista quando o usuário puxa a tela para baixo.
  function atualizar() {
    setAtualizando(true);
    carregarTarefas();
  }

  // Tenta buscar as tarefas novamente após um erro.
  function tentarDeNovo() {
    setCarregando(true);
    carregarTarefas();
  }

  // Transforma o nome da coluna em um texto mais amigável.
  function nomeColuna(coluna) {
    const nomes = {
      afazer: "A fazer",
      andamento: "Em andamento",
      concluido: "Concluída",
    };

    return nomes[coluna] || coluna;
  }

  return (
    <SafeAreaView style={styles.tela}>
      <View style={styles.conteudo}>
        {/* Cabeçalho com título e link para o perfil */}
        <View style={styles.cabecalho}>
          <Text style={styles.titulo}>Minhas tarefas</Text>

          <Link href="/perfil" style={styles.linkPerfil}>
            Perfil
          </Link>
        </View>

        <Text style={styles.boasVindas}>
          Olá, {usuario?.nome}!
        </Text>

        {carregando && (
          <ActivityIndicator size="large" color="#C4B5FD" />
        )}

        {!carregando && erro !== "" && (
          <View>
            <Text style={styles.erro}>{erro}</Text>

            <Pressable
              style={styles.botaoTentar}
              onPress={tentarDeNovo}
              accessibilityRole="button"
            >
              <Text style={styles.textoBotao}>Tentar de novo</Text>
            </Pressable>
          </View>
        )}

        {!carregando && erro === "" && (
          <FlatList
            data={tarefas}
            ListHeaderComponent={() => (
              <Text style={styles.total}>
                {tarefas.length} tarefas, {pendentes} pendentes
              </Text>
            )}
            keyExtractor={(item) => String(item.id)}
            ItemSeparatorComponent={() => (
              <View style={styles.separador} />
            )}
            refreshing={atualizando}
            onRefresh={atualizar}
            renderItem={({ item }) => (
              <CartaoTarefa
                tarefa={item}
                onPress={() => router.push(`/tarefa/${item.id}`)}
              />
            )}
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
  cabecalho: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#C4B5FD",
  },
  linkPerfil: {
    color: "#C4B5FD",
    fontSize: 16,
    fontWeight: "bold",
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
  separador: {
    height: 1,
    backgroundColor: "#49336B",
    marginBottom: 12,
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
  botaoTentar: {
    backgroundColor: "#49336B",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 8,
  },
  textoBotao: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },
});
