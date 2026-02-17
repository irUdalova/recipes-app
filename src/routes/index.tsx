import { Button } from "../components/Button";
import { useRandomRecipes } from "../hooks/useRandomRecipes";
import { Icon } from "../components/Icon";
import type { TRecipe } from "../api/getRecipe";
import { useLikedRecipesContext } from "../hooks/useLikedRecipes";
import { Recipe } from "../components/Recipe";
import { RecipeSkeleton } from "../loader/RecipeSkeleton";
import { ErrorState } from "../components/ErrorState";

export const Route = createFileRoute({
  component: Index,
});

function Index() {
  const navigate = Route.useNavigate();
  const likedRecipes = useLikedRecipesContext();
  const randomQueries = useRandomRecipes(3);

  const isLoading = randomQueries.some((q) => q.isLoading);
  const isError = randomQueries.some((q) => q.isError);

  const randomRecipes = randomQueries.map((q) => q.data).filter(Boolean);
  const safeRandomRecipes = randomRecipes.filter(
    (recipe): recipe is TRecipe => recipe !== undefined,
  );

  if (isError) return <ErrorState />;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative flex min-h-[520px] items-center justify-center px-4 md:min-h-[600px]">
        <img
          src="/assets/img/hero-bg.jpg"
          alt="Hero background image"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 mx-auto max-w-4xl py-20 text-center">
          <div className="mb-6 flex justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-16 w-16 text-emerald-600"
            >
              <path d="M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z"></path>
              <path d="M6 17h12"></path>
            </svg>
          </div>
          <h1 className="mb-6 text-4xl font-bold text-balance text-white md:text-6xl">
            Discover Amazing Recipes
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-pretty text-gray-200 md:text-xl">
            Explore thousands of delicious recipes from around the world. Save
            your favorites, check ingredient lists, and cook with confidence.”
          </p>
          <Button
            variant={"active"}
            onClick={() =>
              navigate({
                to: "/recipes",
              })
            }
          >
            Start Exploring
          </Button>
        </div>
      </section>

      {/* How to Use Section */}
      <section className="bg-white px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">
            How It Works
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                <Icon
                  name="search"
                  className="h-8 w-8 text-emerald-600"
                  size="32"
                />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                1. Explore & Search
              </h3>
              <p className="text-gray-600">
                Browse thousands of recipes or search by name, category, or
                cuisine type.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                <Icon
                  name="favorite"
                  className="h-8 w-8 text-emerald-600"
                  size="32"
                />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                2. Save Favorites
              </h3>
              <p className="text-gray-600">
                Add recipes to your Kitchen to keep track of meals you want to
                cook.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                <Icon
                  name="list_alt"
                  className="h-8 w-8 text-emerald-600"
                  size="32"
                />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                3. Shop Smart
              </h3>
              <p className="text-gray-600">
                Get an automatic ingredients overview from your saved recipes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Today's Inspiration Section */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-center text-3xl font-bold text-gray-900">
            Today&apos;s Inspiration
          </h2>
          <p className="mx-auto mb-12 max-w-xl text-center text-gray-500">
            Not sure what to cook? Let these recipes spark your creativity.
          </p>
          {isLoading ? (
            <div className="grid gap-6 md:grid-cols-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <RecipeSkeleton key={index} />
              ))}
            </div>
          ) : safeRandomRecipes.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-3">
              {safeRandomRecipes.map((recipe) => (
                <Recipe
                  key={recipe.idMeal}
                  recipeData={recipe}
                  likedRecipes={likedRecipes}
                />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No recipes found.</p>
          )}
        </div>
      </section>
    </div>
  );
}
