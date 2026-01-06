import { queryOptions } from "@tanstack/react-query";
import * as z from "zod";

export const Category = z.enum([
  "Beef",
  "Chicken",
  "Dessert",
  "Lamb",
  "Miscellaneous",
  "Pasta",
  "Pork",
  "Seafood",
  "Side",
  "Starter",
  "Vegan",
  "Vegetarian",
  "Breakfast",
  "Goat",
]);

export type TStrCategory = z.infer<typeof Category>;

type TCategory = {
  idCategory: string;
  strCategory: TStrCategory;
  strCategoryThumb: string;
  strCategoryDescription: string;
};

async function getAllCategories(): Promise<TCategory[]> {
  const response = await fetch(
    "https://www.themealdb.com/api/json/v1/1/categories.php",
  );
  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }
  const data = await response.json();
  return data.categories;
}

const getAllCategoriesQueryOptions = queryOptions<TCategory[]>({
  queryKey: ["categories"] as const,
  queryFn: getAllCategories,
});

export default getAllCategoriesQueryOptions;
