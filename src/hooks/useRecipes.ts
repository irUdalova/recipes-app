import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { Tmeals } from "../api/filterByCategory";
import { getRecipeQueryOptions, type TRecipe } from "../api/getRecipe";
import type { useLikedRecipes } from "./useLikedRecipes";

export type TRecipeData = TRecipe | Tmeals;

export type RecepieCardParam = {
  recipeData: TRecipeData;
  likedRecipes: ReturnType<typeof useLikedRecipes>;
  onMouseEnter?: React.MouseEventHandler<HTMLDivElement>;
  onMouseLeave?: React.MouseEventHandler<HTMLDivElement>;
};

function isFullRecipe(meal: TRecipe | Tmeals): meal is TRecipe {
  return "strInstructions" in meal;
}

export function useRecipes(data: TRecipeData) {
  const queryClient = useQueryClient();
  const recipeId = data.idMeal;

  if (isFullRecipe(data)) {
    queryClient.setQueryData(["recipe", recipeId], data);
  }

  return useQuery({
    ...getRecipeQueryOptions(recipeId),
    enabled: !isFullRecipe(data),
  });
}
