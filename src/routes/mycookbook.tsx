import { useQueries } from "@tanstack/react-query";
import { useLikedRecipesContext } from "../hooks/useLikedRecipes";
import getRecipeQueryOptions from "../api/getRecipe";
import { Icon } from "../components/Icon";
import { Button } from "../components/Button";
import { useState } from "react";
import { extractIngredients, type Ingredient } from "../helper/normalizeData";
import { Recipe } from "../components/Recipe";
import { RecipeSkeleton } from "../loader/RecipeSkeleton";
import { ErrorState } from "../components/ErrorState";

export const Route = createFileRoute({
  component: MyCookbook,
});

function MyCookbook() {
  const navigate = Route.useNavigate();
  const [hoveredRecipe, setHoveredRecipe] = useState<string | null>(null);
  //to control likes
  const likedRecipes = useLikedRecipesContext();
  const { liked } = likedRecipes;

  const recipeQueries = useQueries({
    queries: liked.map((id) => getRecipeQueryOptions(id)),
  });

  // data format:
  // recipeQueries = [
  //   { data, isLoading, error }, ...
  // ]

  const isLoading = recipeQueries.some((q) => q.isLoading);
  const isError = recipeQueries.some((q) => q.isError);

  const normalizedRecipeData = recipeQueries
    .map((query) => {
      if (!query.data) return null;

      return {
        recipeID: query.data.idMeal,
        ingredients: extractIngredients(query.data),
      };
    })
    .filter(
      (item): item is { recipeID: string; ingredients: Ingredient[] } =>
        item !== null,
    );

  // Aggregate ingredients from all recipes
  const aggregateIngredients = () => {
    const ingredientMap = new Map<
      string,
      { amount: string; highlighted: boolean }
    >();

    normalizedRecipeData.forEach((item) => {
      const isHighlighted = hoveredRecipe === item?.recipeID;
      item?.ingredients.forEach((ingredient) => {
        if (ingredientMap.has(ingredient.name)) {
          const existing = ingredientMap.get(ingredient.name)!;

          ingredientMap.set(ingredient.name, {
            amount: `${existing.amount} + ${ingredient.measure}`,
            highlighted: existing.highlighted || isHighlighted,
          });
        } else {
          ingredientMap.set(ingredient.name, {
            amount: ingredient.measure,
            highlighted: isHighlighted,
          });
        }
      });
    });

    return Array.from(ingredientMap.entries()).map(([name, data]) => ({
      name,
      amount: data.amount,
      highlighted: data.highlighted,
    }));
  };

  const ingredientsOverview = aggregateIngredients();

  if (isError) return <ErrorState />;

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">My Cookbook</h1>
        {recipeQueries.length === 0 ? (
          <div className="py-16 text-center">
            <div className="mb-4 text-gray-400">
              <Icon name="box" className="mx-auto h-16 w-16" size="62" />
            </div>
            <h2 className="mb-4 text-2xl font-semibold text-gray-600">
              Your Cookbook is empty
            </h2>
            <p className="mb-6 text-gray-500">
              Start adding recipes to build your collection!
            </p>

            <Button
              variant={"active"}
              onClick={() =>
                navigate({
                  to: "/recipes",
                })
              }
            >
              Explore Recipes
            </Button>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Liked Recipes */}
            <div className="lg:col-span-2">
              <h2 className="mb-6 text-2xl font-bold text-gray-900">
                Liked Recipes
              </h2>

              {isLoading ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {Array.from({ length: 12 }).map((_, index) => (
                    <RecipeSkeleton key={index} />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {recipeQueries.map((query, index) => {
                    if (query.isLoading) return <RecipeSkeleton key={index} />;
                    if (!query.data) return null;

                    return (
                      <Recipe
                        key={query.data.idMeal}
                        recipeData={query.data}
                        likedRecipes={likedRecipes}
                        onMouseEnter={() => setHoveredRecipe(query.data.idMeal)}
                        onMouseLeave={() => setHoveredRecipe(null)}
                      />
                    );
                  })}
                </div>
              )}
            </div>

            {/* Ingredients Overview */}
            <div>
              <h2 className="mb-6 text-2xl font-bold text-gray-900">
                Ingredients Overview
              </h2>
              <div className="sticky top-8 rounded-lg border border-gray-300 bg-white text-gray-900 shadow-2xs">
                <div className="p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="font-semibold text-gray-900">
                      {ingredientsOverview.length} ingredients
                    </span>
                  </div>
                  {ingredientsOverview.length === 0 ? (
                    <p className="py-4 text-center text-gray-500">
                      No ingredients yet
                    </p>
                  ) : (
                    <ul className="space-y-3">
                      {ingredientsOverview.map((ingredient, index) => (
                        <li
                          key={index}
                          className={`flex items-center justify-between rounded px-3 py-2 transition-colors ${
                            ingredient.highlighted
                              ? "border border-emerald-200 bg-emerald-50"
                              : "border-b border-gray-100 last:border-b-0"
                          }`}
                        >
                          <span
                            className={`${ingredient.highlighted ? "font-medium text-emerald-900" : "text-gray-900"}`}
                          >
                            {ingredient.name}
                          </span>
                          <span
                            className={`text-sm ${ingredient.highlighted ? "text-emerald-700" : "text-gray-600"}`}
                          >
                            {ingredient.amount}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
