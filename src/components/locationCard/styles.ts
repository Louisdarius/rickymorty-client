import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  card: {
    backgroundColor: "#292D36",
    borderRadius: 16,
    margin: 4,
    flex: 1,
    minHeight: 120,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  content: {
    padding: 12,
    flex: 1,
    justifyContent: "space-between",
  },
  name: {
    color: "#52EDC8",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
  type: {
    color: "#fff",
    fontSize: 14,
    marginBottom: 2,
  },
  dimension: {
    color: "#aaa",
    fontSize: 12,
  },
});
