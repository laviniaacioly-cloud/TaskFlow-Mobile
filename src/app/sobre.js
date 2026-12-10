import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Sobre() {
  return (
    <SafeAreaView style={styles.tela}>
      <View style={styles.conteudo}>
        <Text style={styles.titulo}>Sobre o TaskFlow</Text>

        <Text style={styles.texto}>
          O TaskFlow é uma aplicação para gerenciamento de tarefas,
          permitindo organizar e acompanhar as atividades de forma
          simples e prática.
        </Text>

        <Text style={styles.subtitulo}>Tecnologias Usadas</Text>

        <Text style={styles.item}>• React Native</Text>
        <Text style={styles.item}>• Expo</Text>
        <Text style={styles.item}>• Axios</Text>
        <Text style={styles.item}>• Expo Router</Text>

        <Text style={styles.subtitulo}>Desenvolvedor</Text>

        <Text style={styles.texto}>Lavínia D Acioly</Text>
        <Text style={styles.texto}>Programação Full Stack</Text>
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
    marginBottom: 20,
  },
  subtitulo: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#C4B5FD",
    marginTop: 24,
    marginBottom: 12,
  },
  texto: {
    color: "#FFFFFF",
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 10,
  },
  item: {
    color: "#FFFFFF",
    fontSize: 16,
    marginBottom: 10,
  },
});
