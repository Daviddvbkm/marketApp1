import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Market from "./Components/Market/Market";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Marché</Text>
      <Market />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#000"
  },
  title: {
    fontSize: 26,
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20
  }
});
