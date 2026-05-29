import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";

import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
} from "react-native";

import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import { NavigationContainer, useNavigation } from "@react-navigation/native";

import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

export default function App() {
  const [pokemons, setPokemons] = useState([]);
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    const getPokemons = async () => {
      try {
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");

        const data = await res.json();

        setPokemons(data.results);
      } catch (error) {
        console.error("error en funcion getPokemons", error);
      }
    };

    getPokemons();
  }, []);

  const getPokemon = async (nombre) => {
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);

      const data = await res.json();

      setPokemon(data);
    } catch (error) {
      console.error("error en funcion getPokemon", error);
    }
  };

  const Home = () => {
    const navigation = useNavigation();

    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.arriba}>
          <Text>Lista de pokemons</Text>

          <FlatList
            data={pokemons}
            keyExtractor={(item) => item.name}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => {
                  getPokemon(item.name);
                }}
              >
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
                style={{ width: 150, height: 150 }}
                source={{
                  uri: pokemon?.sprites?.front_default,
                }}
              />

              <Text>{pokemon.name}</Text>

              <Pressable
                onPress={() => {
                  navigation.navigate("Detalles", {
                    pokemon: pokemon,
                  });
                }}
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
  };

  const Detalles = ({ route }) => {
    const { pokemon } = route.params;

    return (
      <ScrollView style={styles.detallesContainer}>
        {/* PARTE SUPERIOR */}
        <View style={styles.topContainer}>
          <Text style={styles.numero}>#{pokemon.id}</Text>

          <Image
            style={styles.imagen}
            source={{
              uri:
                pokemon?.sprites?.other?.["official-artwork"]?.front_default ||
                pokemon?.sprites?.front_default,
            }}
          />
        </View>

        {/* PARTE INFERIOR */}
        <View style={styles.infoContainer}>
          <Text style={styles.nombre}>{pokemon.name}</Text>

          {/* TIPOS */}
          <View style={styles.typesRow}>
            {pokemon.types.map((item, index) => (
              <View key={index} style={styles.typeBadge}>
                <Text style={styles.typeText}>{item.type.name}</Text>
              </View>
            ))}
          </View>

          {/* PESO Y ALTURA */}
          <View style={styles.dataRow}>
            <View>
              <Text style={styles.dataNumero}>{pokemon.weight / 10} KG</Text>

              <Text style={styles.dataLabel}>Peso</Text>
            </View>

            <View>
              <Text style={styles.dataNumero}>{pokemon.height / 10} M</Text>

              <Text style={styles.dataLabel}>Altura</Text>
            </View>
          </View>

          {/* ESTADÍSTICAS */}
          <Text style={styles.baseStats}>Estadísticas Base</Text>

          {pokemon.stats.map((item, index) => {
            const porcentaje = (item.base_stat / 300) * 100;

            return (
              <View key={index} style={styles.statRow}>
                <Text style={styles.statName}>
                  {item.stat.name.toUpperCase()}
                </Text>

                <View style={styles.progressBackground}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: `${porcentaje}%`,
                      },
                    ]}
                  />

                  <Text style={styles.statText}>{item.base_stat}/300</Text>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    );
  };

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Home" component={Home} />

          <Stack.Screen name="Detalles" component={Detalles} />
        </Stack.Navigator>

        <StatusBar style="auto" />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  arriba: {
    flex: 0.7,
    backgroundColor: "pink",
  },

  abajo: {
    flex: 0.3,
    backgroundColor: "blue",
  },

  detallesContainer: {
    flex: 1,
    backgroundColor: "#2b2b33",
  },

  topContainer: {
    height: 300,
    backgroundColor: "#f4a261",
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    justifyContent: "center",
    alignItems: "center",
  },

  numero: {
    position: "absolute",
    top: 50,
    right: 20,
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },

  imagen: {
    width: 220,
    height: 220,
  },

  infoContainer: {
    flex: 1,
    padding: 20,
  },

  nombre: {
    color: "white",
    fontSize: 40,
    textAlign: "center",
    textTransform: "capitalize",
    fontWeight: "bold",
    marginBottom: 20,
  },

  typesRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 30,
  },

  typeBadge: {
    backgroundColor: "#d62828",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    marginHorizontal: 10,
  },

  typeText: {
    color: "white",
    fontWeight: "bold",
    textTransform: "capitalize",
  },

  dataRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 30,
  },

  dataNumero: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
  },

  dataLabel: {
    color: "#aaa",
    textAlign: "center",
    marginTop: 5,
  },

  baseStats: {
    color: "white",
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  statRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  statName: {
    width: 50,
    color: "white",
    fontWeight: "bold",
  },

  progressBackground: {
    flex: 1,
    height: 22,
    backgroundColor: "#e0e0e0",
    borderRadius: 20,
    overflow: "hidden",
    justifyContent: "center",
  },

  progressFill: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: "#ff595e",
    borderRadius: 20,
  },

  statText: {
    textAlign: "center",
    color: "black",
    fontWeight: "bold",
    fontSize: 12,
  },
});
