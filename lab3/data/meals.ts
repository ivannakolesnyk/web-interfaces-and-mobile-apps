export interface Meal {
  id: string;
  name: string;
  category: "Breakfast" | "Lunch" | "Dinner";
  imageUrl: string;
  ingredients: string[];
  description: string;
}

export const CATEGORIES = ["Breakfast", "Lunch", "Dinner"] as const;

export type Category = (typeof CATEGORIES)[number];

export const MEALS: Meal[] = [
  {
    id: "b1",
    name: "Pancakes",
    category: "Breakfast",
    imageUrl:
      "https://t4.ftcdn.net/jpg/06/16/54/31/240_F_616543183_GzjUDjwo7f7iUmKsN5vvmh1IRJ84iqUq.jpg",
    ingredients: ["Flour", "Eggs", "Milk", "Butter", "Sugar", "Baking Powder"],
    description:
      "Fluffy golden pancakes served with maple syrup and fresh berries. A classic morning treat that is quick to prepare and endlessly customizable.",
  },
  {
    id: "b2",
    name: "Avocado Toast",
    category: "Breakfast",
    imageUrl:
      "https://t3.ftcdn.net/jpg/02/75/18/84/240_F_275188407_VIsOZVgxB6VFjiwoAvfonLh4ck7ME3Ha.jpg",
    ingredients: [
      "Sourdough Bread",
      "Avocado",
      "Lemon Juice",
      "Salt",
      "Red Pepper Flakes",
      "Cherry Tomatoes",
    ],
    description:
      "Creamy mashed avocado on crispy toasted sourdough, topped with cherry tomatoes and a sprinkle of red pepper flakes.",
  },
  {
    id: "b3",
    name: "Omelette",
    category: "Breakfast",
    imageUrl:
      "https://t3.ftcdn.net/jpg/19/01/35/00/240_F_1901350004_kcMJ8VCARDmtiiIc9CpF80srdXsvHL7n.jpg",
    ingredients: [
      "Eggs",
      "Cheese",
      "Bell Pepper",
      "Onion",
      "Mushrooms",
      "Butter",
    ],
    description:
      "A hearty three-egg omelette loaded with sauteed vegetables and melted cheese. Protein-packed and satisfying.",
  },
  {
    id: "l1",
    name: "Caesar Salad",
    category: "Lunch",
    imageUrl:
      "https://t3.ftcdn.net/jpg/03/58/17/32/240_F_358173246_z1SoDlhEfiIiZ3ypxKKNq7yFBxcjbOoR.jpg",
    ingredients: [
      "Romaine Lettuce",
      "Croutons",
      "Parmesan",
      "Caesar Dressing",
      "Lemon",
      "Anchovy",
    ],
    description:
      "Crisp romaine lettuce tossed in tangy Caesar dressing, topped with crunchy croutons and shaved Parmesan.",
  },
  {
    id: "l2",
    name: "Club Sandwich",
    category: "Lunch",
    imageUrl:
      "https://t3.ftcdn.net/jpg/00/98/48/10/240_F_98481054_Fhm6otc5jrftmI58xtCjd2UMjykmvGQ0.jpg",
    ingredients: [
      "Toasted Bread",
      "Turkey",
      "Bacon",
      "Lettuce",
      "Tomato",
      "Mayonnaise",
    ],
    description:
      "A triple-decker sandwich stacked with sliced turkey, crispy bacon, fresh lettuce, and ripe tomato.",
  },
  {
    id: "l3",
    name: "Tomato Soup",
    category: "Lunch",
    imageUrl:
      "https://t3.ftcdn.net/jpg/06/98/70/82/240_F_698708218_aC5sLsj4H9dR7vjTCBBGiuNQDa9aoWYh.jpg",
    ingredients: ["Tomatoes", "Onion", "Garlic", "Basil", "Cream", "Olive Oil"],
    description:
      "A velvety smooth tomato soup with a swirl of cream and fresh basil. Comfort food at its finest.",
  },
  {
    id: "d1",
    name: "Grilled Salmon",
    category: "Dinner",
    imageUrl:
      "https://t3.ftcdn.net/jpg/17/72/07/84/240_F_1772078470_c3KnXyk72zoomjEUJM7QzqfOyi9onGwz.jpg",
    ingredients: [
      "Salmon Fillet",
      "Lemon",
      "Dill",
      "Garlic",
      "Olive Oil",
      "Asparagus",
    ],
    description:
      "Perfectly grilled salmon fillet with a lemon-dill glaze, served alongside tender roasted asparagus.",
  },
  {
    id: "d2",
    name: "Spaghetti Bolognese",
    category: "Dinner",
    imageUrl:
      "https://t4.ftcdn.net/jpg/06/06/40/75/240_F_606407590_WzWoqhj7ireAGIx5ZbNlde1o47vTnw4b.jpg",
    ingredients: [
      "Spaghetti",
      "Ground Beef",
      "Tomato Sauce",
      "Onion",
      "Garlic",
      "Parmesan",
    ],
    description:
      "Al dente spaghetti smothered in a rich, slow-simmered beef Bolognese sauce, finished with Parmesan.",
  },
  {
    id: "d3",
    name: "Chicken Stir-Fry",
    category: "Dinner",
    imageUrl:
      "https://t3.ftcdn.net/jpg/17/30/56/74/240_F_1730567459_K5mdXHkUy3yBfnmf2I8TLke5tmr29Z62.jpg",
    ingredients: [
      "Chicken Breast",
      "Broccoli",
      "Soy Sauce",
      "Ginger",
      "Garlic",
      "Rice",
    ],
    description:
      "Tender chicken strips and crisp broccoli wok-fried in a savory ginger-soy sauce, served over steamed rice.",
  },
];

export function getMealsByCategory(category: string): Meal[] {
  return MEALS.filter((meal) => meal.category === category);
}

export function getMealById(id: string): Meal | undefined {
  return MEALS.find((meal) => meal.id === id);
}
