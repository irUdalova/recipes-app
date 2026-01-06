import { queryOptions } from "@tanstack/react-query";
import type { TStrCategory } from "./getAllCategories";

export type Tmeals = {
  strMeal: string;
  strMealThumb: string;
  idMeal: string;
};

async function filterByCategory(category: string): Promise<Tmeals[]> {
  const response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`,
  );
  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }
  const data = await response.json();
  return data.meals;
}

const filterByCategoryQueryOptions = (category?: TStrCategory) =>
  queryOptions<Tmeals[]>({
    queryKey: ["filterByCategory", category],
    queryFn: () => filterByCategory(category as TStrCategory),
    enabled: !!category,
  });

export default filterByCategoryQueryOptions;
