import React from "react";
import { View, Text, Image, Pressable } from "react-native";

export default function PokemonPreview({ pokemon, onViewDetails }) {
  if (!pokemon) return <Text>Selecciona un pokemon para ver sus detalles</Text>;

  return (
    <View>
      <Image
        style={{ width: 150, height: 150 }}
        source={{ uri: pokemon?.sprites?.front_default }}
      />

      <Text style={{ textTransform: "capitalize" }}>{pokemon.name}</Text>

      <Pressable onPress={() => onViewDetails(pokemon)}>
        <Text>Ver detalles</Text>
      </Pressable>
    </View>
  );
}
