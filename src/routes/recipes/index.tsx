import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import getAllCategoriesQueryOptions, {
  Category,
} from "../../api/getAllCategories";
import filterByCategoryQueryOptions from "../../api/filterByCategory";
import * as z from "zod";
import searchByNameQueryOptions from "../../api/searchByName";

const searchParametersSchema = z.object({
  query: z.string().optional(),
  category: Category.optional(),
  page: z.string().optional(),
});

export const Route = createFileRoute({
  validateSearch: (search) => searchParametersSchema.parse(search),
  component: Recipes,
});

function Recipes() {
  const navigate = Route.useNavigate();
  const { query, category: categorySearch, page } = Route.useSearch();

  const { data: allCategories } = useQuery(getAllCategoriesQueryOptions);
  const { data: searchRecipes } = useQuery(searchByNameQueryOptions(query));

  const { data: filterRecipes } = useQuery(
    filterByCategoryQueryOptions(categorySearch),
  );

  const recipes = categorySearch ? filterRecipes : searchRecipes;

  return (
    <>
      <div className="flex flex-wrap gap-4">
        {allCategories &&
          allCategories.map((item) => (
            <button
              key={item.idCategory}
              className="shadow-light-3 hover:shadow-light-2 focus:shadow-light-2 active:shadow-light-2 dark:hover:shadow-dark-strong dark:focus:shadow-dark-strong dark:active:shadow-dark-strong inline-block rounded bg-neutral-100 px-6 pt-2.5 pb-2 text-xs leading-normal font-medium text-neutral-600 uppercase transition duration-150 ease-in-out hover:bg-neutral-200 focus:bg-neutral-200 focus:ring-0 focus:outline-none active:bg-neutral-200 motion-reduce:transition-none dark:shadow-black/30"
              onClick={() => {
                navigate({
                  search: (prev) => ({
                    ...prev,
                    category: item.strCategory,
                  }),
                });
              }}
            >
              {item.strCategory}
            </button>
          ))}
      </div>
      <pre>
        {JSON.stringify({ query, category: categorySearch, page }, null, 2)}
      </pre>
      ;
      <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {recipes &&
          recipes.map((item) => (
            <div
              key={item.idMeal}
              className="bg-card text-card-foreground overflow-hidden rounded-lg border shadow-md transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-video">
                <img
                  alt={item.strMeal}
                  className="h-full w-full object-cover"
                  src={item.strMealThumb}
                ></img>
              </div>

              <div className="p-4">
                <div className="mb-3 flex gap-2">
                  {/* <div
                    className="focus:ring-ring inline-flex cursor-pointer items-center rounded-full border border-transparent bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-200 focus:ring-2 focus:ring-offset-2 focus:outline-hidden"
                    data-v0-t="badge"
                  >
                    {item.strCategory}
                  </div> */}
                  {/* <div
                    className="focus:ring-ring text-foreground inline-flex cursor-pointer items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors hover:bg-gray-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden"
                    data-v0-t="badge"
                  >
                    {item.strArea}
                  </div> */}
                </div>
                <h3 className="mb-3 text-lg font-semibold text-gray-900">
                  {item.strMeal}
                </h3>
                <div className="flex justify-between gap-2">
                  <Link
                    to="/recipes/$recipeId"
                    params={{ recipeId: item.idMeal }}
                    className="block"
                  >
                    <button className="ring-offset-background focus-visible:ring-ring border-input bg-background hover:bg-accent hover:text-accent-foreground inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-md border px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0">
                      View Recipe
                    </button>
                  </Link>
                  <button className="ring-offset-background focus-visible:ring-ring [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 text-primary-foreground inline-flex h-10 items-center justify-center gap-2 rounded-md bg-gray-600 px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors hover:bg-gray-700 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50">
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
                      className="lucide lucide-heart h-4 w-4"
                    >
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
      </div>
    </>
  );
}
