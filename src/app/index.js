
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, router, useFocusEffect } from "expo-router";
import api, { mensagensDeErro } from "../api";
import { useAuth } from "../contextos/AuthContext";
import CartaoTarefa from "../componentes/CartaoTarefa";

export default function Tarefas() {
  const { usuario } = useAuth();

  // Guarda as tarefas recebidas da API.
  const [tarefas, setTarefas] = useState([]);

  // Controla o carregamento da lista.
  const [carregando, setCarregando] = useState(true);

  // Guarda possíveis mensagens de erro.
  const [erro, setErro] = useState("");

  // Controla a atualização da lista ao puxar a tela.
  const [atualizando, setAtualizando] = useState(false);

  // Conta quantas tarefas ainda não foram concluídas.
  const pendentes = tarefas.filter((tarefa) => !tarefa.concluida_em).length;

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

  // Busca as tarefas ao abrir a tela e sempre que ela voltar a ter foco.
  useFocusEffect(
    useCallback(() => {
      carregarTarefas();
    }, []),
  );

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

        <Text style={styles.boasVindas}>Olá, {usuario?.nome}!</Text>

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

        {/* Botão flutuante para cadastrar uma nova tarefa */}
        <Pressable
          style={styles.botaoFlutuante}
          onPress={() => router.push("/formulario")}
          accessibilityRole="button"
          accessibilityLabel="Adicionar nova tarefa"
        >
          <Text style={styles.textoBotaoFlutuante}>+</Text>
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
    paddingBottom: 90,
  },
  separador: {
    height: 1,
    backgroundColor: "#49336B",
    marginBottom: 12,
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
  botaoFlutuante: {
    position: "absolute",
    right: 24,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#7C3AED",
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
  },
  textoBotaoFlutuante: {
    color: "#FFFFFF",
    fontSize: 32,
    lineHeight: 36,
    fontWeight: "bold",
  },
});
