import React from "react";
import { SafeAreaView, View, Text } from "react-native";
import usePokemons from "../hooks/usePokemons";
import usePokemon from "../hooks/usePokemon";
import PokemonList from "../components/PokemonList";
import PokemonPreview from "../components/PokemonPreview";
import styles from "../styles/common";

export default function HomeScreen({ navigation }) {
  const { pokemons } = usePokemons();
  const { pokemon, fetchPokemon } = usePokemon(null);

  const handleViewDetails = (p) => navigation.navigate("Detalles", { pokemon: p });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.arriba}>
        <Text>Lista de pokemons</Text>

        <PokemonList data={pokemons} onPress={fetchPokemon} />
      </View>

      <View style={styles.abajo}>
        <Text>Detalles del pokemon</Text>

        <PokemonPreview pokemon={pokemon} onViewDetails={handleViewDetails} />
      </View>
    </SafeAreaView>
  );
}
