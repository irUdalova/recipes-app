export const Route = createFileRoute({
  component: Recipe,
  loader: async ({ params }) => {
    return {
      recipeId: params.recipeId,
    };
  },
});

function Recipe() {
  const { recipeId } = Route.useParams();
  return <div>Hello this is recipe {recipeId}!</div>;
}
