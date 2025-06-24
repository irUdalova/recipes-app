import App from "../App";

export const Route = createFileRoute({
  component: Index,
});

function Index() {
  return (
    <div className="p-2">
      <App />
    </div>
  );
}
