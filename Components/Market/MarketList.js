import React from "react";
import { FlatList } from "react-native";
import MarketListItem from "./MarketListItem";

export default function MarketList(props) {
  return (
    <FlatList
      data={props.produits}
      keyExtractor={(item) => item.id.toString()}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => (
        <MarketListItem produit={item} />
      )}
    />
  );
}