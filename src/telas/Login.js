import { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState("");

  // logo abaixo dos estados:
  function entrar() {
    if (email.trim() === "" || senha === "") {
      setErro("Preencha o e-mail e a senha.");
      return;
    }
    setErro("");
    // Amanhã (Dia 3): aqui entra a chamada para a API
    console.log("Entrando com", email);
  }

  return (
    <SafeAreaView style={styles.tela}>
      <KeyboardAvoidingView behavior="padding" style={styles.conteudo}>
        <Image source={require("../../assets/logo.png")} style={styles.logo} />
        <Text style={styles.titulo}>TaskFlow</Text>
        <Text style={styles.subtitulo}>Entre para ver suas tarefas</Text>
        <Text style={styles.rotulo}>E-mail</Text>
        <TextInput
          style={[styles.campo, styles.campoEmail]}
          placeholder="seu@gmail.com"
          value={email}
          onChangeText={(texto) => {
            setEmail(texto);
            setErro("");
          }}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Text style={styles.rotulo}>Senha</Text>
        <View style={styles.linhaSenha}>
          <TextInput
            style={[styles.campo, styles.campoSenha]}
            placeholder="Sua senha"
            value={senha}
            onChangeText={(texto) => {
              setSenha(texto);
              setErro("");
            }}
            secureTextEntry={!mostrarSenha}
            autoCapitalize="none"
          />

          <Pressable
            onPress={() => setMostrarSenha(!mostrarSenha)}
            accessibilityRole="button"
            style={styles.botaoOlho}
          >
            <Text style={styles.textoOlho}>
              {mostrarSenha ? "Ocultar" : "Mostrar"}
            </Text>
          </Pressable>
        </View>

        {erro !== "" && <Text style={styles.erro}>{erro}</Text>}
        <Pressable
          onPress={entrar}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.botao,

            // Deixa o botão meio apagado se algum campo estiver vazio.
            (!email.trim() || !senha.trim()) && { opacity: 0.5 },

            // Escurece o botão enquanto o dedo está pressionado.
            pressed && styles.botaoPressionado,
          ]}
        >
          <Text style={styles.textoBotao}>Entrar</Text>
        </Pressable>

        <Pressable onPress={() => console.log("Esqueci minha senha")}>
          <Text style={styles.linkSenha}>Esqueci minha senha</Text>
        </Pressable>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// Estilos da tela de Login.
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

  logo: {
    width: 88,
    height: 88,
    alignSelf: "center",
    marginBottom: 12,
  },

  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#7C3AED",
    textAlign: "center",
  },

  subtitulo: {
    fontSize: 15,
    color: "#C4B5FD",
    textAlign: "center",
    marginBottom: 16,
  },

  rotulo: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginTop: 16,
    marginBottom: 6,
  },

  campo: {
    backgroundColor: "#17151F",
    borderWidth: 1,
    borderColor: "#49336B",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: "#FFFFFF",
  },

  linhaSenha: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  campoSenha: {
    flex: 1,
  },

  botaoOlho: {
    paddingHorizontal: 8,
    paddingVertical: 12,
  },

  textoOlho: {
    color: "#C4B5FD",
    fontWeight: "bold",
  },

  erro: {
    color: "#F87171",
    marginTop: 12,
  },

  botao: {
    backgroundColor: "#7C3AED",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 24,
  },

  botaoPressionado: {
    backgroundColor: "#6D28D9",
  },

  textoBotao: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  linkSenha: {
    color: "#60A5FA",
    textAlign: "center",
    marginTop: 16,
    fontSize: 14,
  },
});
