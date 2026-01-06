import { queryOptions } from "@tanstack/react-query";
import type { TRecipe } from "./getRecipe";

async function searchByName(name: string): Promise<TRecipe[]> {
  const response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`,
  );
  if (!response.ok) {
    throw new Error("Failed to search");
  }
  const data = await response.json();
  return data.meals;
}

const searchByNameQueryOptions = (name: string = "") =>
  queryOptions<TRecipe[]>({
    queryKey: ["searchByName", name],
    queryFn: () => searchByName(name),
    // enabled: !!name,
  });

export default searchByNameQueryOptions;
