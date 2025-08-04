import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#292D36",
    margin: 6,
    padding: 18,
    borderRadius: 18,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#52EDC888",
    shadowRadius: 8,
    shadowOpacity: 0.09,
    shadowOffset: { width: 2, height: 4 },
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
    backgroundColor: "#23272F",
  },
  name: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 17,
    marginBottom: 2,
    letterSpacing: 0.4,
  },
  details: { color: "#aaa", fontSize: 13, marginBottom: 7 },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    position: "absolute",
    top: 14,
    right: 14,
  },
});
