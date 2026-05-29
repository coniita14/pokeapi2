import React from "react";
import { ScrollView, View, Text, Image } from "react-native";
import styles from "../styles/common";
import StatRow from "../components/StatRow";

export default function DetallesScreen({ route }) {
  const { pokemon } = route.params;

  return (
    <ScrollView style={styles.detallesContainer}>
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

      <View style={styles.infoContainer}>
        <Text style={styles.nombre}>{pokemon.name}</Text>

        <View style={styles.typesRow}>
          {pokemon.types.map((item, index) => (
            <View key={index} style={styles.typeBadge}>
              <Text style={styles.typeText}>{item.type.name}</Text>
            </View>
          ))}
        </View>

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

        <Text style={styles.baseStats}>Estadísticas Base</Text>

        {pokemon.stats.map((item, index) => (
          <StatRow key={index} name={item.stat.name} value={item.base_stat} />
        ))}
      </View>
    </ScrollView>
  );
}
