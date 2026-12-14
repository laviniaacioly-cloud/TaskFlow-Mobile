
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Stack,
  useFocusEffect,
  useLocalSearchParams,
  useRouter,
} from "expo-router";
import api, { mensagensDeErro } from "../../api";

export default function DetalhesTarefa() {
  // Recebe o ID enviado pelo card da lista.
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [tarefa, setTarefa] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  // Busca a tarefa sempre que a tela ganha foco.
  useFocusEffect(
    useCallback(() => {
      async function carregarTarefa() {
        setCarregando(true);

        try {
          const resposta = await api.get(`/tarefas/${id}`);
          setTarefa(resposta.data);
          setErro("");
        } catch (e) {
          setErro(mensagensDeErro(e).join("\n"));
        } finally {
          setCarregando(false);
        }
      }

      carregarTarefa();
    }, [id]),
  );

  // Pergunta antes de excluir a tarefa.
  function confirmarExclusao() {
    Alert.alert("Excluir tarefa", "Deseja mesmo excluir esta tarefa?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Excluir", style: "destructive", onPress: excluir },
    ]);
  }

  // Exclui a tarefa pela API.
  async function excluir() {
    try {
      await api.delete(`/tarefas/${id}`);
      router.back();
    } catch (e) {
      setErro(mensagensDeErro(e).join("\n"));
    }
  }

  // Traduz a coluna para um texto mais amigável.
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
      <Stack.Screen
        options={{
          title: carregando ? "Tarefa" : tarefa?.texto || "Tarefa",
        }}
      />

      <View style={styles.conteudo}>
        <Text style={styles.titulo}>Detalhes da tarefa</Text>

        {carregando && (
          <ActivityIndicator size="large" color="#C4B5FD" />
        )}

        {!carregando && erro !== "" && (
          <Text style={styles.erro}>{erro}</Text>
        )}

        {!carregando && tarefa && (
          <>
            <View style={styles.cartao}>
              {/* Faixa lateral com a cor da prioridade */}
              <View
                style={[
                  styles.faixa,
                  {
                    backgroundColor: tarefa.prioridade_cor || "#A78BFA",
                  },
                ]}
              />

              <View style={styles.conteudoCartao}>
                <Text style={styles.rotulo}>Descrição</Text>
                <Text style={styles.texto}>{tarefa.texto}</Text>

                <Text style={styles.rotulo}>Prioridade</Text>

                <View style={styles.linha}>
                  <Text style={styles.texto}>
                    {tarefa.prioridade || "Não definida"}
                  </Text>

                  <View
                    style={[
                      styles.indicador,
                      {
                        backgroundColor: tarefa.prioridade_cor || "#C4B5FD",
                      },
                    ]}
                  />
                </View>

                <Text style={styles.rotulo}>Situação</Text>
                <Text style={styles.texto}>
                  {nomeColuna(tarefa.coluna)}
                </Text>

                <Text style={styles.rotulo}>Projeto</Text>
                <Text style={styles.texto}>
                  {tarefa.projeto || "Sem projeto"}
                </Text>

                <Text style={styles.rotulo}>Responsável</Text>
                <Text style={styles.texto}>
                  {tarefa.usuario || "Não informado"}
                </Text>
              </View>
            </View>

            {/* Botões para editar ou excluir a tarefa */}
            <View style={styles.acoes}>
              <Pressable
                onPress={() => router.push(`/formulario?id=${id}`)}
                accessibilityRole="button"
                style={[styles.botaoAcao, styles.botaoEditar]}
              >
                <Text style={styles.textoEditar}>Editar</Text>
              </Pressable>

              <Pressable
                onPress={confirmarExclusao}
                accessibilityRole="button"
                style={[styles.botaoAcao, styles.botaoExcluir]}
              >
                <Text style={styles.textoExcluir}>Excluir</Text>
              </Pressable>
            </View>
          </>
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
    padding: 24,
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#C4B5FD",
    marginBottom: 24,
  },
  cartao: {
    flexDirection: "row",
    overflow: "hidden",
    backgroundColor: "#17151F",
    borderWidth: 1,
    borderColor: "#49336B",
    borderRadius: 12,
    padding: 0,
  },
  faixa: {
    width: 6,
  },
  conteudoCartao: {
    flex: 1,
    padding: 20,
  },
  rotulo: {
    color: "#C4B5FD",
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 8,
  },
  texto: {
    color: "#FFFFFF",
    fontSize: 16,
  },
  linha: {
    flexDirection: "row",
    alignItems: "center",
  },
  indicador: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginLeft: 8,
  },
  erro: {
    color: "#F87171",
    fontSize: 15,
  },
  acoes: {
    flexDirection: "row",
    gap: 12,
    marginTop: 20,
  },
  botaoAcao: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: "center",
  },
  botaoEditar: {
    backgroundColor: "#17151F",
    borderWidth: 1,
    borderColor: "#7C3AED",
  },
  textoEditar: {
    color: "#C4B5FD",
    fontWeight: "bold",
    fontSize: 15,
  },
  botaoExcluir: {
    backgroundColor: "#7F1D1D",
  },
  textoExcluir: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },
});
