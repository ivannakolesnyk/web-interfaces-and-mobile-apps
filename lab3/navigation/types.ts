import type {
  NavigatorScreenParams,
  CompositeScreenProps,
} from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";

export type HomeStackParamList = {
  Categories: undefined;
  Meals: { category: string };
  MealDetail: { mealId: string };
};

export type RootTabParamList = {
  Home: NavigatorScreenParams<HomeStackParamList>;
  Profile: undefined;
};

export type CategoriesScreenProps = CompositeScreenProps<
  NativeStackScreenProps<HomeStackParamList, "Categories">,
  BottomTabScreenProps<RootTabParamList>
>;

export type MealsScreenProps = CompositeScreenProps<
  NativeStackScreenProps<HomeStackParamList, "Meals">,
  BottomTabScreenProps<RootTabParamList>
>;

export type MealDetailScreenProps = CompositeScreenProps<
  NativeStackScreenProps<HomeStackParamList, "MealDetail">,
  BottomTabScreenProps<RootTabParamList>
>;

export type ProfileScreenProps = BottomTabScreenProps<
  RootTabParamList,
  "Profile"
>;
