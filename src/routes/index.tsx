export const Route = createFileRoute({
  component: Index,
});

function Index() {
  return (
    <div className="p-2">
      <div>
        <h1>Recipes app</h1>
      </div>
    </div>
  );
}
