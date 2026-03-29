import React, { useLayoutEffect } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
} from "react-native";
import { getMealsByCategory } from "../data/meals";
import type { MealsScreenProps } from "../navigation/types";

export default function MealsScreen({ route, navigation }: MealsScreenProps) {
  const { category } = route.params;
  const meals = getMealsByCategory(category);

  useLayoutEffect(() => {
    navigation.setOptions({ title: category });
  }, [navigation, category]);

  return (
    <View style={styles.container}>
      <FlatList
        data={meals}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [
              styles.card,
              pressed && styles.cardPressed,
            ]}
            onPress={() =>
              navigation.navigate("MealDetail", { mealId: item.id })
            }
          >
            <Image source={{ uri: item.imageUrl }} style={styles.image} />
            <Text style={styles.mealName}>{item.name}</Text>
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
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 16,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  cardPressed: {
    opacity: 0.7,
  },
  image: {
    width: "100%",
    height: 150,
  },
  mealName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    padding: 14,
  },
});
