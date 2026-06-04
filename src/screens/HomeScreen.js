import { useEffect, useState } from "react";

import { FlatList, Pressable, Text, View, Image } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useNavigation } from "@react-navigation/native";

import styles from "../styles/homeStyles";

import { getPokemons, getPokemon } from "../services/pokeApi";

export default function HomeScreen() {
  const navigation = useNavigation();

  const [pokemons, setPokemons] = useState([]);
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    cargarPokemons();
  }, []);

  const cargarPokemons = async () => {
    const data = await getPokemons();
    setPokemons(data);
  };

  const seleccionarPokemon = async (nombre) => {
    const data = await getPokemon(nombre);
    setPokemon(data);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.arriba}>
        <Text>Lista de pokemons</Text>

        <FlatList
          data={pokemons}
          keyExtractor={(item) => item.name}
          renderItem={({ item }) => (
            <Pressable onPress={() => seleccionarPokemon(item.name)}>
              <Text>{item.name}</Text>
            </Pressable>
          )}
        />
      </View>

      <View style={styles.abajo}>
        <Text>Detalles del pokemon</Text>

        {pokemon ? (
          <View>
            <Image
              style={styles.pokemonImage}
              source={{
                uri: pokemon.sprites.front_default,
              }}
            />

            <Text>{pokemon.name}</Text>

            <Pressable
              onPress={() => navigation.navigate("Detalles", { pokemon })}
            >
              <Text>Ver detalles</Text>
            </Pressable>
          </View>
        ) : (
          <Text>Selecciona un pokemon para ver sus detalles</Text>
        )}
      </View>
    </SafeAreaView>
  );
}
