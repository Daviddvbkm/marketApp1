import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";

export default function MarketListItem({ produit }) {
  return (
    <View style={styles.card}>
      <Image source={produit.image} style={styles.image} />

      <View style={styles.overlay}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{produit.badge}</Text>
        </View>

        <Text style={styles.nom}>{produit.nom}</Text>
        <Text style={styles.prix}>{produit.prix} $</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 5,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#122",
    elevation: 6
  },
  image: {
    width: "100%",
    height: 200,
    resizeMode: "cover"
  },
  overlay: {
    position: "absolute",
    bottom: 15,
    left: 15
  },
  badge: {
    backgroundColor: "#C9A227",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 8
  },
  badgeText: {
    color: "#000",
    fontSize: 12,
    fontWeight: "bold"
  },
  nom: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold"
  },
  prix: {
    color: "#C9A227",
    fontSize: 16,
    marginTop: 4
  }
});
