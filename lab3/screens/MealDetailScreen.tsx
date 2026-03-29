import React, { useLayoutEffect } from "react";
import { View, Text, Image, ScrollView, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getMealById } from "../data/meals";
import type { MealDetailScreenProps } from "../navigation/types";

export default function MealDetailScreen({
  route,
  navigation,
}: MealDetailScreenProps) {
  const { mealId } = route.params;
  const meal = getMealById(mealId);

  useLayoutEffect(() => {
    if (meal) {
      navigation.setOptions({ title: meal.name });
    }
  }, [navigation, meal]);

  if (!meal) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Meal not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: meal.imageUrl }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Ingredients</Text>
        {meal.ingredients.map((ingredient, index) => (
          <View key={index} style={styles.ingredientRow}>
            <Ionicons name="ellipse" size={8} color="#3498db" />
            <Text style={styles.ingredientText}>{ingredient}</Text>
          </View>
        ))}

        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>{meal.description}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    fontSize: 16,
    color: "#999",
  },
  image: {
    width: "100%",
    height: 250,
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginTop: 16,
    marginBottom: 10,
  },
  ingredientRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  ingredientText: {
    fontSize: 16,
    color: "#555",
    marginLeft: 10,
  },
  description: {
    fontSize: 16,
    color: "#555",
    lineHeight: 24,
  },
});
