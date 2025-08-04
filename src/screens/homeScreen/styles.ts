import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#050606ff" },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 12,
  },
  title: { color: "#52EDC8", fontWeight: "bold", fontSize: 24 },
  navigationContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  navButton: {
    backgroundColor: "#52EDC8",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    minWidth: 120,
    alignItems: "center",
  },
  navButtonText: {
    color: "#23272F",
    fontWeight: "bold",
    fontSize: 16,
  },
  search: {
    backgroundColor: "#23272F",
    color: "#fff",
    borderRadius: 14,
    padding: 12,
    marginHorizontal: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#353940",
  },
  grid: { flex: 1, paddingHorizontal: 8 },
  loadMore: {
    alignSelf: "center",
    margin: 18,
    paddingHorizontal: 30,
    paddingVertical: 10,
    backgroundColor: "#52EDC8",
    borderRadius: 100,
  },
  loadMoreText: { color: "#23272F", fontWeight: "bold", fontSize: 16 },
  noResults: {
    color: "#aaa",
    textAlign: "center",
    marginTop: 44,
    fontSize: 18,
  },
});
