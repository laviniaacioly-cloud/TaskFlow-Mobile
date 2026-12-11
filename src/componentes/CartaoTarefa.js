
import { Pressable, StyleSheet, Text, View } from "react-native";

// Cartão individual de cada tarefa.
// Recebe os dados da tarefa e a ação de quando o cartão for pressionado.
export default function CartaoTarefa({ tarefa, onPress }) {
  // Verifica se a tarefa já foi concluída.
  const concluida = !!tarefa.concluida_em;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.cartao,
        pressed && styles.cartaoPressionado,
      ]}
    >
      {/* Faixa lateral com a cor da prioridade */}
      <View
        style={[
          styles.faixa,
          { backgroundColor: tarefa.prioridade_cor || "#A78BFA" },
        ]}
      />

      <View style={styles.conteudo}>
        {/* Título da tarefa */}
        <Text
          style={[
            styles.texto,
            concluida && styles.textoConcluido,
          ]}
          numberOfLines={2}
        >
          {tarefa.texto}
        </Text>

        {/* Projeto e responsável */}
        <Text style={styles.detalhe} numberOfLines={1}>
          {tarefa.projeto} · {tarefa.usuario}
        </Text>

        <View style={styles.rodape}>
          {/* Prioridade */}
          <Text
            style={[
              styles.prioridade,
              { color: tarefa.prioridade_cor || "#A78BFA" },
            ]}
          >
            ● {tarefa.prioridade}
          </Text>

          {/* Selo de tarefa concluída */}
          {concluida && (
            <Text style={styles.selo}>Concluída</Text>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cartao: {
    flexDirection: "row",
    backgroundColor: "#17151F",
    borderWidth: 1,
    borderColor: "#49336B",
    borderRadius: 12,
    marginBottom: 12,
    overflow: "hidden",
  },

  cartaoPressionado: {
    backgroundColor: "#292039",
  },

  faixa: {
    width: 6,
  },

  conteudo: {
    flex: 1,
    padding: 14,
    gap: 6,
  },

  texto: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  textoConcluido: {
    color: "#94A3B8",
    textDecorationLine: "line-through",
  },

  detalhe: {
    fontSize: 13,
    color: "#C4B5FD",
  },

  rodape: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  prioridade: {
    fontSize: 13,
    fontWeight: "bold",
  },

  selo: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#86EFAC",
    backgroundColor: "#292039",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
});
