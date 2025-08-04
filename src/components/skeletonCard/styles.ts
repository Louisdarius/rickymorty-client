import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  skeleton: {
    flex: 1,
    backgroundColor: "#292D36",
    margin: 6,
    padding: 18,
    borderRadius: 18,
    alignItems: "center",
    opacity: 0.4,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#444",
    marginBottom: 10,
  },
  barShort: {
    width: 50,
    height: 12,
    backgroundColor: "#555",
    marginBottom: 7,
    borderRadius: 7,
  },
  barLong: { width: 70, height: 10, backgroundColor: "#555", borderRadius: 6 },
});
