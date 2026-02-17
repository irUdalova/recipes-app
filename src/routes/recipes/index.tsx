import { useQuery } from "@tanstack/react-query";
import getAllCategoriesQueryOptions, {
  Category,
} from "../../api/getAllCategories";
import filterByCategoryQueryOptions from "../../api/filterByCategory";
import * as z from "zod";
import searchByNameQueryOptions from "../../api/searchByName";
import { Button } from "../../components/Button";
import { useLikedRecipesContext } from "../../hooks/useLikedRecipes";
import { Pagination } from "../../components/Pagination";
import type { TRecipeData } from "../../hooks/useRecipes";
import { Input } from "../../components/Input";
import useDebounce from "../../hooks/useDebounce";
import { Recipe } from "../../components/Recipe";
import { RecipeSkeleton } from "../../loader/RecipeSkeleton";
import { ErrorState } from "../../components/ErrorState";

export const Route = createFileRoute({
  validateSearch: (search) => searchParametersSchema.parse(search),
  component: Recipes,
});

const searchParametersSchema = z.object({
  query: z.string().optional(),
  category: Category.optional(),
  page: z.number().optional(),
});

function Recipes() {
  const navigate = Route.useNavigate();
  const { query, category: categorySearch, page } = Route.useSearch();
  const isSearchMode = Boolean(query);
  const debouncedSearchValue = useDebounce(query, 1000);

  //to control likes
  const likedRecipes = useLikedRecipesContext();

  const { data: allCategories, isLoading: isCategoriesLoading } = useQuery(
    getAllCategoriesQueryOptions,
  );
  const {
    data: searchRecipes,
    isLoading: isSearchLoading,
    isFetching: isSearchFetching,
    isError: isSearchError,
  } = useQuery({
    ...searchByNameQueryOptions(debouncedSearchValue),
    enabled: !categorySearch,
  });

  const {
    data: filterRecipes,
    isLoading: isFilterLoading,
    isFetching: isFilterFetching,
    isError: isFilterError,
  } = useQuery(filterByCategoryQueryOptions(categorySearch));

  const isRecipesLoading = categorySearch ? isFilterLoading : isSearchLoading;
  const isRecipesFetching = categorySearch
    ? isFilterFetching
    : isSearchFetching;
  const isRecipesError = categorySearch ? isFilterError : isSearchError;

  const recipes = categorySearch ? filterRecipes : searchRecipes;

  // pagination data
  const recipesPerPage = 12;
  const currentPage = page ? page : 1;

  let currentRecipes: TRecipeData[] = [];
  let totalPages = 0;

  if (recipes) {
    totalPages = Math.ceil(recipes.length / recipesPerPage);

    const startIndex = (currentPage - 1) * recipesPerPage;
    currentRecipes = recipes.slice(startIndex, startIndex + recipesPerPage);
  }

  if (isRecipesError) return <ErrorState />;

  return (
    <>
      <div className="min-h-screen bg-gray-50 px-4 py-8">
        <div className="mx-auto max-w-6xl">
          <h1 className="mb-8 text-3xl font-bold text-gray-900">
            Explore Recipes
          </h1>
          {/* Search */}
          <div className="relative mb-8">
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
              className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 transform text-gray-400"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </svg>

            <Input
              type="text"
              placeholder="Search recipes..."
              value={isSearchMode ? query : ""}
              onChange={(e) => {
                navigate({
                  search: {
                    query: e.target.value,
                    page: 1,
                  },
                });
              }}
              className="py-3 pl-10 text-lg"
            />
          </div>
          {/* Category Filters */}
          {isCategoriesLoading ? (
            <div className="mb-8 h-24 w-full animate-pulse rounded bg-gray-200" />
          ) : (
            <div className="mb-8 flex flex-wrap gap-4">
              {
                <Button
                  variant={categorySearch ? "outline" : "active"}
                  className={`transition ${isSearchMode ? "opacity-30 hover:opacity-100" : "opacity-100"} `}
                  onClick={() =>
                    navigate({
                      to: "/recipes",
                    })
                  }
                >
                  Popular
                </Button>
              }
              {allCategories &&
                allCategories.map((item) => (
                  <Button
                    key={item.idCategory}
                    variant={
                      categorySearch === item.strCategory ? "active" : "outline"
                    }
                    className={`transition ${isSearchMode ? "opacity-30 hover:opacity-100" : "opacity-100"} `}
                    onClick={() => {
                      navigate({
                        search: {
                          category: item.strCategory,
                          page: 1,
                        },
                      });
                    }}
                  >
                    {item.strCategory}
                  </Button>
                ))}
            </div>
          )}
          {query && (
            <div className="mb-8">
              Search results for
              <span className="pl-2 font-bold text-emerald-600">"{query}"</span>
            </div>
          )}

          <div
            className={
              isRecipesFetching ? "pointer-events-none opacity-50" : ""
            }
          >
            {isRecipesLoading ? (
              <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 12 }).map((_, index) => (
                  <RecipeSkeleton key={index} />
                ))}
              </div>
            ) : (
              <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {currentRecipes &&
                  currentRecipes.map((item) => (
                    <Recipe
                      key={item.idMeal}
                      recipeData={item}
                      likedRecipes={likedRecipes}
                    />
                  ))}
              </div>
            )}
          </div>

          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            setCurrentPage={(current) => {
              navigate({
                search: (prev) => ({
                  ...prev,
                  page: current,
                }),
              });
            }}
          />
        </div>
      </div>
    </>
  );
}
