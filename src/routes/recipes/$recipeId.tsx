import { useQuery } from "@tanstack/react-query";
import getRecipeQueryOptions from "../../api/getRecipe";
import { useLikedRecipesContext } from "../../hooks/useLikedRecipes";
import { RecipeImage } from "../../components/RecipeImage";
import { LikeButton } from "../../components/LikeButton";
import {
  extractIngredients,
  normalizeInstructions,
} from "../../helper/normalizeData";
import { Button } from "../../components/Button";
import { Icon } from "../../components/Icon";
import { RecipePageSkeleton } from "../../loader/RecipePageSkeleton";
import { ErrorState } from "../../components/ErrorState";

export const Route = createFileRoute({
  component: Recipe,
});

function Recipe() {
  const { recipeId } = Route.useParams();
  const { isLiked, toggleLike } = useLikedRecipesContext();
  const {
    data: recipe,
    isLoading,
    isError,
  } = useQuery(getRecipeQueryOptions(recipeId));

  //normalize data recipe - extract ingredients and measurements
  let recipeIngredients;
  let instructions;
  if (recipe) {
    recipeIngredients = extractIngredients(recipe);
    instructions = normalizeInstructions(recipe.strInstructions);
  }

  if (isLoading) return <RecipePageSkeleton />;
  if (isError) return <ErrorState />;

  return (
    <>
      {recipe && (
        <div className="min-h-screen bg-gray-50 px-4 py-8">
          <div className="mx-auto max-w-4xl">
            {/* Header */}
            <div className="mb-8">
              <div className="mb-3 flex gap-2">
                <div className="focus:ring-ring inline-flex items-center rounded-full border border-transparent bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 transition-colors focus:ring-2 focus:ring-offset-2 focus:outline-hidden">
                  {recipe.strCategory}
                </div>
                <div className="focus:ring-ring text-foreground inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:ring-2 focus:ring-offset-2 focus:outline-hidden">
                  {recipe.strArea}
                </div>
              </div>
              <h1 className="mb-4 text-4xl font-bold text-gray-900">
                {recipe.strMeal}
              </h1>
            </div>

            {/* Image */}
            <div className="mb-8 aspect-video overflow-hidden rounded-lg">
              <RecipeImage
                path={recipe.strMealThumb}
                className={"h-full w-full border border-gray-300 object-cover"}
                title={recipe.strMeal}
              />
            </div>

            {/* Add to Kitchen Button */}
            <div className="mb-8">
              <LikeButton
                onClick={() => toggleLike(recipe.idMeal)}
                isLiked={isLiked(recipe.idMeal)}
                size="lg"
                showText={true}
              />
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              {/* Ingredients */}
              <div className="rounded-lg border border-gray-300 bg-white text-gray-900 shadow-2xs">
                <div className="p-6">
                  <h2 className="mb-4 text-2xl font-bold text-gray-900">
                    Ingredients
                  </h2>
                  <ul className="space-y-3">
                    {recipeIngredients &&
                      recipeIngredients.map((ingredient, index) => (
                        <li
                          key={index}
                          className="flex items-center justify-between border-b border-gray-100 py-2 last:border-b-0"
                        >
                          <span className="text-gray-900">
                            {ingredient.name}
                          </span>
                          <span className="text-gray-600">
                            {ingredient.measure}
                          </span>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>

              {/* Instructions */}
              <div className="rounded-lg border border-gray-300 bg-white text-gray-900 shadow-2xs">
                <div className="p-6">
                  <h2 className="mb-4 text-2xl font-bold text-gray-900">
                    Instructions
                  </h2>
                  <ol className="space-y-4">
                    {instructions &&
                      instructions.map((instruction, index) => (
                        <li key={index} className="flex gap-4">
                          <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-emerald-600 text-sm font-semibold text-white">
                            {index + 1}
                          </span>
                          <p className="leading-relaxed text-gray-700">
                            {instruction}
                          </p>
                        </li>
                      ))}
                  </ol>
                </div>
              </div>
            </div>

            {/* YouTube Video Link */}
            {recipe.strYoutube && (
              <div className="mt-8 rounded-lg border border-gray-300 bg-white text-gray-900 shadow-2xs">
                <div className="p-6">
                  <h2 className="mb-4 text-2xl font-bold text-gray-900">
                    Video Tutorial
                  </h2>
                  <a
                    href={recipe.strYoutube}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="outline"
                      className="hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                    >
                      <Icon name="open_in_new" className="mr-2 h-4 w-4" />
                      Watch on YouTube
                    </Button>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
