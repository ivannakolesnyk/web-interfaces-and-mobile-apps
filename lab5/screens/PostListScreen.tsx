import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useAddPost } from "../hooks/useAddPost";
import { useDeletePost } from "../hooks/useDeletePost";
import { SimplePostList } from "../components/SimplePostList";
import { InfinitePostList } from "../components/InfinitePostList";

export function PostListScreen() {
  const [title, setTitle] = useState("");
  const [useInfinite, setUseInfinite] = useState(false);

  const addMutation = useAddPost();
  const deleteMutation = useDeletePost();

  const handleAdd = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    addMutation.mutate(trimmed);
    setTitle("");
    Keyboard.dismiss();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Text style={styles.heading}>Personal Library</Text>

      <View style={styles.toggleRow}>
        <TouchableOpacity
          style={[styles.toggleButton, !useInfinite && styles.toggleActive]}
          onPress={() => setUseInfinite(false)}
        >
          <Text
            style={[styles.toggleText, !useInfinite && styles.toggleTextActive]}
          >
            All Posts
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggleButton, useInfinite && styles.toggleActive]}
          onPress={() => setUseInfinite(true)}
        >
          <Text
            style={[styles.toggleText, useInfinite && styles.toggleTextActive]}
          >
            Infinite Scroll
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="New post title..."
          value={title}
          onChangeText={setTitle}
          onSubmitEditing={handleAdd}
          returnKeyType="done"
        />
        <TouchableOpacity
          style={[
            styles.addButton,
            addMutation.isPending && styles.buttonDisabled,
          ]}
          onPress={handleAdd}
          disabled={addMutation.isPending}
        >
          {addMutation.isPending ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.addButtonText}>Add</Text>
          )}
        </TouchableOpacity>
      </View>

      {addMutation.isError && (
        <Text style={styles.mutationError}>Failed to add post. Try again.</Text>
      )}

      {useInfinite ? (
        <InfinitePostList onDelete={(id) => deleteMutation.mutate(id)} />
      ) : (
        <SimplePostList onDelete={(id) => deleteMutation.mutate(id)} />
      )}

      <StatusBar style="auto" />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    paddingTop: 60,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2c3e50",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  toggleRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    marginBottom: 12,
    gap: 8,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#3498db",
    alignItems: "center",
  },
  toggleActive: {
    backgroundColor: "#3498db",
  },
  toggleText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#3498db",
  },
  toggleTextActive: {
    color: "#fff",
  },
  form: {
    flexDirection: "row",
    paddingHorizontal: 16,
    marginBottom: 8,
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  addButton: {
    backgroundColor: "#27ae60",
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  mutationError: {
    color: "#e74c3c",
    fontSize: 13,
    paddingHorizontal: 16,
    marginBottom: 4,
  },
});
