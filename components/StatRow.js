import React from "react";
import { View, Text } from "react-native";

export default function StatRow({ name, value }) {
  const porcentaje = (value / 300) * 100;

  return (
    <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 15 }}>
      <Text style={{ width: 80, color: "white", fontWeight: "bold" }}>{name.toUpperCase()}</Text>

      <View style={{ flex: 1, height: 22, backgroundColor: "#e0e0e0", borderRadius: 20, overflow: "hidden", justifyContent: "center" }}>
        <View style={{ position: "absolute", left: 0, top: 0, bottom: 0, backgroundColor: "#ff595e", borderRadius: 20, width: `${porcentaje}%` }} />

        <Text style={{ textAlign: "center", color: "black", fontWeight: "bold", fontSize: 12 }}>{value}/300</Text>
      </View>
    </View>
  );
}
