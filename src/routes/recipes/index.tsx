import { Link } from "@tanstack/react-router";

export const Route = createFileRoute({
  component: Recipes,
});

function Recipes() {
  const recipes = [
    { id: "1", title: "Recipe 1" },
    { id: "2", title: "Recipe 2" },
    { id: "3", title: "Recipe 3" },
  ];
  return (
    <>
      <div>
        {recipes.map((item) => (
          <div key={item.id}>
            <Link to="/recipes/$recipeId" params={{ recipeId: item.id }}>
              {item.title}
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}
