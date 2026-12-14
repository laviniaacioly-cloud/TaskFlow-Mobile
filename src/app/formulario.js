
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Picker } from "@react-native-picker/picker";

import api, { mensagensDeErro } from "../api";
import { useAuth } from "../contextos/AuthContext";
import SeletorOpcoes from "../componentes/SeletorOpcoes";

// Situações disponíveis para a tarefa.
const SITUACOES = [
  { valor: "afazer", texto: "A fazer" },
  { valor: "andamento", texto: "Em andamento" },
  { valor: "concluido", texto: "Concluída" },
];

export default function Formulario() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { usuario } = useAuth();

  // Se existir um id, o formulário estará no modo de edição.
  const editando = !!id;

  // Campos da tarefa.
  const [texto, setTexto] = useState("");
  const [idPrioridade, setIdPrioridade] = useState(2);
  const [usuarioId, setUsuarioId] = useState(usuario?.id);
  const [projetoId, setProjetoId] = useState(null);
  const [coluna, setColuna] = useState("afazer");

  // Listas carregadas da API.
  const [prioridades, setPrioridades] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [projetos, setProjetos] = useState([]);

  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erros, setErros] = useState([]);

  // Busca as listas necessárias para preencher os seletores.
  useEffect(() => {
    async function carregarDados() {
      try {
        const [rPrioridades, rUsuarios, rProjetos] = await Promise.all([
          api.get("/prioridades"),
          api.get("/usuarios"),
          api.get("/projetos"),
        ]);

        setPrioridades(rPrioridades.data);
        setUsuarios(rUsuarios.data);
        setProjetos(rProjetos.data);
        setProjetoId(rProjetos.data[0]?.id);

        // Se estiver editando, busca os dados da tarefa.
        if (editando) {
          const resposta = await api.get(`/tarefas/${id}`);
          const tarefa = resposta.data;

          setTexto(tarefa.texto);
          setIdPrioridade(tarefa.prioridade_id);
          setUsuarioId(tarefa.usuario_id);
          setProjetoId(tarefa.projeto_id);
          setColuna(tarefa.coluna);
        }
      } catch (e) {
        setErros(mensagensDeErro(e));
      } finally {
        setCarregando(false);
      }
    }

    carregarDados();
  }, [id]);

  // Envia os dados para criar ou atualizar a tarefa.
  async function salvar() {
    // Impede salvar uma tarefa sem descrição.
    if (!texto.trim()) {
      setErros(["O campo Tarefa é obrigatório."]);
      return;
    }

    setErros([]);
    setSalvando(true);

    const dados = {
      texto: texto.trim(),
      coluna,
      prioridade_id: Number(idPrioridade),
      usuario_id: usuarioId,
      projeto_id: projetoId,
    };

    try {
      if (editando) {
        await api.put(`/tarefas/${id}`, dados);
      } else {
        await api.post("/tarefas", dados);
      }

      router.back();
    } catch (e) {
      setErros(mensagensDeErro(e));
    } finally {
      setSalvando(false);
    }
  }

  // Enquanto as listas são carregadas, mostra a animação.
  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#C4B5FD" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.tela} edges={["bottom"]}>
      <Stack.Screen
        options={{ title: editando ? "Editar tarefa" : "Nova tarefa" }}
      />

      <ScrollView
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.rotulo}>Tarefa</Text>

        <TextInput
          style={styles.campoTexto}
          value={texto}
          onChangeText={setTexto}
          placeholder="Descreva a tarefa"
          placeholderTextColor="#9CA3AF"
          multiline
        />

        <Text style={styles.contador}>{texto.length} caracteres</Text>

        <Text style={styles.rotulo}>Responsável</Text>

        <View style={styles.caixaPicker}>
          <Picker
            selectedValue={usuarioId}
            onValueChange={setUsuarioId}
            style={styles.picker}
          >
            {usuarios.map((u) => (
              <Picker.Item key={u.id} label={u.nome} value={u.id} />
            ))}
          </Picker>
        </View>

        <Text style={styles.rotulo}>Projeto</Text>

        <View style={styles.caixaPicker}>
          <Picker
            selectedValue={projetoId}
            onValueChange={setProjetoId}
            style={styles.picker}
          >
            {projetos.map((p) => (
              <Picker.Item key={p.id} label={p.nome} value={p.id} />
            ))}
          </Picker>
        </View>

        <SeletorOpcoes
          rotulo="Prioridade"
          opcoes={prioridades.map((p) => ({
            valor: p.id,
            texto: p.descricao,
          }))}
          valor={idPrioridade}
          onMudar={setIdPrioridade}
        />

        <SeletorOpcoes
          rotulo="Situação"
          opcoes={SITUACOES}
          valor={coluna}
          onMudar={setColuna}
        />

        {erros.length > 0 && (
          <View style={styles.caixaErros}>
            {erros.map((mensagem, i) => (
              <Text key={i} style={styles.erro}>
                • {mensagem}
              </Text>
            ))}
          </View>
        )}

        {/* Botão desabilitado somente quando o campo está vazio ou salvando. */}
        <Pressable
          onPress={salvar}
          disabled={salvando || !texto.trim()}
          accessibilityRole="button"
          style={[
            styles.botao,
            (!texto.trim() || salvando) && styles.botaoDesabilitado,
          ]}
        >
          {salvando ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.textoBotao}>Salvar</Text>
          )}
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#000000",
  },
  centro: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000000",
  },
  conteudo: {
    padding: 16,
  },
  rotulo: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#C4B5FD",
    marginBottom: 8,
  },
  campoTexto: {
    backgroundColor: "#17151F",
    borderWidth: 1,
    borderColor: "#49336B",
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: "#FFFFFF",
    minHeight: 80,
    textAlignVertical: "top",
    marginBottom: 0,
  },
  caixaPicker: {
    backgroundColor: "#17151F",
    borderWidth: 1,
    borderColor: "#49336B",
    borderRadius: 10,
    marginBottom: 16,
  },
  picker: {
    color: "#FFFFFF",
  },
  caixaErros: {
    backgroundColor: "#2A151F",
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    gap: 4,
  },
  erro: {
    color: "#F87171",
  },
  botao: {
    backgroundColor: "#7C3AED",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
  },
  botaoDesabilitado: {
    opacity: 0.5,
  },
  textoBotao: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  contador: {
    color: "#A78BFA",
    fontSize: 12,
    textAlign: "right",
    marginBottom: 16,
  },
});
