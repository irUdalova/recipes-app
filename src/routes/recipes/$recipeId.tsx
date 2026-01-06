import { useQuery } from "@tanstack/react-query";
import getRecipeQueryOptions from "../../api/getRecipe";

export const Route = createFileRoute({
  component: Recipe,
  // loader: async ({ params }) => {
  //   return {
  //     recipeId: params.recipeId,
  //   };
  // },
});

function Recipe() {
  const { recipeId } = Route.useParams();
  console.log("recipeId", recipeId);
  const { data: recipe } = useQuery(getRecipeQueryOptions(recipeId));

  return (
    <>
      <div>Hello this is recipe {recipeId}!</div>;
      {recipe && (
        <pre>
          <code>{JSON.stringify(recipe, null, 2)}</code>
        </pre>
      )}
    </>
  );
}
