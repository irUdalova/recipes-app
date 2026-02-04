import { Link } from "@tanstack/react-router";
import { Button } from "./Button";
import { useRecipes, type RecepieCardParam } from "../hooks/useRecipes";
import { LikeButton } from "./LikeButton";
import { RecipeImage } from "./RecipeImage";

export function Recipe({
  recipeData,
  likedRecipes,
  onMouseEnter,
  onMouseLeave,
}: RecepieCardParam) {
  const { isLiked, toggleLike } = likedRecipes;
  const { data: recipe, isLoading } = useRecipes(recipeData);

  if (isLoading) return <div>Loading...</div>;

  return (
    <>
      {recipe && (
        <div
          className="overflow-hidden rounded-lg border border-gray-300 bg-white text-gray-900 shadow-md transition-shadow hover:shadow-lg"
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        >
          <div className="relative aspect-video">
            <RecipeImage
              path={recipe.strMealThumb}
              className={"h-full w-full object-cover"}
              title={recipe.strMeal}
            />
          </div>

          <div className="p-4">
            <div className="mb-3 flex gap-2">
              <div
                className="focus:ring-ring inline-flex items-center rounded-full border border-transparent bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 transition-colors focus:ring-2 focus:ring-offset-2 focus:outline-hidden"
                data-v0-t="badge"
              >
                {recipe?.strCategory}
              </div>
              <div
                className="focus:ring-ring text-foreground inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:ring-2 focus:ring-offset-2 focus:outline-hidden"
                data-v0-t="badge"
              >
                {recipe.strArea}
              </div>
            </div>

            <h3 className="mb-3 text-lg font-semibold text-gray-900">
              {recipe.strMeal}
            </h3>
            <div className="flex gap-2">
              <Link
                to="/recipes/$recipeId"
                params={{ recipeId: recipe.idMeal }}
                className="flex-1"
              >
                <Button variant="secondary" className="w-full">
                  View Recipe
                </Button>
              </Link>

              <LikeButton
                onClick={() => toggleLike(recipe.idMeal)}
                isLiked={isLiked(recipe.idMeal)}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
