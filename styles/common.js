import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
  },

  arriba: {
    flex: 0.7,
    backgroundColor: "pink",
    padding: 12,
  },

  abajo: {
    flex: 0.3,
    backgroundColor: "blue",
    padding: 12,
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
});
