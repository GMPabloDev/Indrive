import { ThemedView } from "@/components/themed-view";
import { Image } from "expo-image";
import { Button, Platform, StyleSheet, Text, TextInput } from "react-native";

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <Image
        source={require("./assets/proyecto/city.jpg")}
        style={styles.imageBackground}
      />

      <ThemedView style={styles.form}>
        <Image
          source={require("./assets/proyecto/user.png")}
          style={styles.imageUser}
        />
        <Text style={styles.textLogin}>Login</Text>
        <TextInput
          style={styles.textInput}
          placeholder="Correo electronico"
          placeholderTextColor="white"
        />
        <TextInput
          style={styles.textInput}
          placeholder="Contraseña"
          placeholderTextColor="white"
        />

        <Button title="Iniciar session" />

        <Text>No tienes cuenta</Text>

        <Button title="Registrate" />
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },
  imageBackground: {
    width: "100%",
    height: "100%",
    opacity: 0.7,
  },
  form: {
    width: "100%",
    position: "absolute",
  },
  imageUser: {
    width: 150,
    height: 150,
  },
  textLogin: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
  },
  textInput: {
    borderBottomWidth: 1,
    borderBottomColor: "white",
  },
  textDontHaveAccount: {},
});
