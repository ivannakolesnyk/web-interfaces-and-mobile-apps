import React from "react";
import { View, Text, FlatList, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { CATEGORIES } from "../data/meals";
import type { CategoriesScreenProps } from "../navigation/types";

const CATEGORY_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  Breakfast: "sunny-outline",
  Lunch: "restaurant-outline",
  Dinner: "moon-outline",
};

export default function CategoriesScreen({
  navigation,
}: CategoriesScreenProps) {
  return (
    <View style={styles.container}>
      <FlatList
        data={CATEGORIES}
        keyExtractor={(item) => item}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [
              styles.card,
              pressed && styles.cardPressed,
            ]}
            onPress={() => navigation.navigate("Meals", { category: item })}
          >
            <Ionicons
              name={CATEGORY_ICONS[item] ?? "fast-food-outline"}
              size={32}
              color="#3498db"
            />
            <Text style={styles.cardText}>{item}</Text>
            <Ionicons name="chevron-forward" size={24} color="#999" />
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  list: {
    padding: 16,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  cardPressed: {
    opacity: 0.7,
  },
  cardText: {
    flex: 1,
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
    marginLeft: 16,
  },
});
