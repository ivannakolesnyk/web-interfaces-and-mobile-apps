import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { Post } from "../api/index";

interface PostItemProps {
  post: Post;
  onDelete: (id: number) => void;
}

export function PostItem({ post, onDelete }: PostItemProps) {
  return (
    <View style={styles.row}>
      <View style={styles.content}>
        <Text style={styles.id}>#{post.id}</Text>
        <Text style={styles.title}>{post.title}</Text>
      </View>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(post.id)}
      >
        <Text style={styles.deleteButtonText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 14,
    marginTop: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  content: {
    flex: 1,
    marginRight: 10,
  },
  id: {
    fontSize: 12,
    color: "#95a5a6",
    marginBottom: 2,
  },
  title: {
    fontSize: 15,
    color: "#2c3e50",
  },
  deleteButton: {
    backgroundColor: "#e74c3c",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  deleteButtonText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
  },
});
