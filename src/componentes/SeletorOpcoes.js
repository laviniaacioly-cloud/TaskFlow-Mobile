
import { Pressable, StyleSheet, Text, View } from "react-native";

// Opções tocáveis (chips): só uma fica marcada por vez.
export default function SeletorOpcoes({
  rotulo,
  opcoes,
  valor,
  onMudar,
}) {
  return (
    <View style={styles.bloco}>
      <Text style={styles.rotulo}>{rotulo}</Text>

      <View style={styles.linha}>
        {opcoes.map((opcao) => {
          // Verifica se esta opção está selecionada.
          const marcada = opcao.valor === valor;

          return (
            <Pressable
              key={opcao.valor}
              onPress={() => onMudar(opcao.valor)}
              accessibilityRole="radio"
              accessibilityState={{ checked: marcada }}
              style={[
                styles.chip,
                marcada && styles.chipMarcado,
              ]}
            >
              <Text
                style={[
                  styles.texto,
                  marcada && styles.textoMarcado,
                ]}
              >
                {opcao.texto}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bloco: {
    marginBottom: 16,
  },
  rotulo: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 8,
  },
  linha: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    borderWidth: 1,
    borderColor: "#49336B",
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: "#FFFFFF",
  },
  chipMarcado: {
    borderColor: "#7C3AED",
    backgroundColor: "#7C3AED",
  },
  texto: {
    fontSize: 14,
    color: "#C4B5FD",
  },
  textoMarcado: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
