import React from "react";
import { View } from "react-native";
import MarketList from "./MarketList";

export default function Market() {
  const produits = [
     {
      id: 1,
      nom: "POMME ROUGE",
      prix: 2.5,
      image: require("../../assets/pomme1.png"),
      badge: "LIMITED"
    },
     {
      id: 2,
      nom: "ANANAS",
      prix: 5.0,
      image: require("../../assets/ananas.png"),
      badge: "LIMITED"
    },
     {
      id: 3,
      nom: "BANANE",
      prix: 1.8,
      image: require("../../assets/Banane.png"),
      badge: "POPULAR"
    },
     {
      id: 4,
      nom: "GRENADE",
      prix: 8.5,
      image: require("../../assets/Grenade.png"),
      badge: "NEW"
    },
     {
      id: 5,
      nom: "MANDARINE",
      prix: 3.5,
      image: require("../../assets/Mandarine.png"),
      badge: "LIMITED"
    },
     {
      id: 6,
      nom: "POIRE",
      prix: 4.3,
      image: require("../../assets/Poire.png"),
      badge: "LIMITED"
    },
  ];

  return (
    <View>
      <MarketList produits={produits} />
    </View>
  );
}
