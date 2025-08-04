import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#23272F",
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  errorText: {
    color: "red",
    fontSize: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#52EDC8",
    marginBottom: 4,
  },
  subTitle: {
    fontSize: 16,
    color: "#aaa",
  },
  favoriteButton: {
    paddingVertical: 10,
    borderRadius: 25,
    alignItems: "center",
    marginVertical: 12,
  },
  favorited: {
    backgroundColor: "#FC5C65",
  },
  notFavorited: {
    borderWidth: 1,
    borderColor: "#52EDC8",
  },
  favoriteButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  infoBlock: {
    flexDirection: "row",
    marginBottom: 12,
  },
  label: {
    flex: 1,
    color: "#aaa",
    fontWeight: "600",
    fontSize: 16,
  },
  value: {
    flex: 2,
    color: "#fff",
    fontSize: 16,
  },
  submitButton: {
    backgroundColor: "#52EDC8",
    borderRadius: 40,
    paddingVertical: 10,
    marginTop: 6,
    alignItems: "center",
  },
  submitButtonText: {
    color: "#23272F",
    fontWeight: "bold",
    fontSize: 16,
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontWeight: "bold",
    color: "#52EDC8",
    fontSize: 20,
    marginBottom: 10,
  },
  characterItem: {
    color: "#fff",
    fontSize: 16,
    paddingVertical: 6,
  },
  commentBox: {
    backgroundColor: "#292D36",
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
  },
  commentUser: {
    color: "#52EDC8",
    fontWeight: "bold",
  },
  commentText: {
    color: "#ddd",
    marginTop: 4,
  },
  commentDate: {
    color: "#666",
    fontSize: 12,
    marginTop: 4,
    textAlign: "right",
  },
  addCommentTitle: {
    fontWeight: "bold",
    color: "#52EDC8",
    fontSize: 16,
    marginBottom: 6,
  },
  commentInput: {
    backgroundColor: "#181A20",
    color: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#52EDC8",
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    minHeight: 40,
    marginBottom: 8,
  },
});
