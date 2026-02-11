import { useQueries } from "@tanstack/react-query";
import { getRandomRecipe } from "../api/getRandomRecipe";

export function useRandomRecipes(count = 3) {
  return useQueries({
    queries: Array.from({ length: count }, (_, i) => ({
      queryKey: ["random-recipe", i],
      queryFn: getRandomRecipe,
    })),
  });
}
