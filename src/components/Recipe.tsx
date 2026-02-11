import { Link } from "@tanstack/react-router";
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
        <Link
          key={recipe.idMeal}
          to="/recipes/$recipeId"
          params={{ recipeId: recipe.idMeal }}
          className="group block"
        >
          <div
            className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-md transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
          >
            <RecipeImage
              path={recipe.strMealThumb}
              className={
                "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              }
              title={recipe.strMeal}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute top-0 right-0 p-6">
              <LikeButton
                onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleLike(recipe.idMeal);
                }}
                isLiked={isLiked(recipe.idMeal)}
                variant="light"
              />
            </div>
            <div className="absolute right-0 bottom-0 left-0 p-6">
              <div className="mb-3 flex gap-2">
                <div
                  className="focus:ring-ring inline-flex items-center rounded-full border border-transparent bg-white px-2.5 py-0.5 text-xs font-semibold text-gray-900 transition-colors focus:ring-2 focus:ring-offset-2 focus:outline-hidden"
                  data-v0-t="badge"
                >
                  {recipe.strCategory}
                </div>
                <div
                  className="focus:ring-ring text-foreground text-whitetransition-colors inline-flex items-center rounded-full border border-white px-2.5 py-0.5 text-xs font-semibold text-white focus:ring-2 focus:ring-offset-2 focus:outline-hidden"
                  data-v0-t="badge"
                >
                  {recipe.strArea}
                </div>
              </div>

              <h3 className="mt-1 text-xl font-semibold text-balance text-white">
                {recipe.strMeal}
              </h3>
            </div>
          </div>
        </Link>
      )}
    </>
  );
}
