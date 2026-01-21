import { createRootRoute, Outlet } from "@tanstack/react-router";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Navbar } from "../components/Navbar";
import Footer from "../components/Footer";
// import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

export const Route = createRootRoute({
  component: () => (
    <>
      <div className="flex min-h-screen flex-col">
        <main className="flex-1">
          <Navbar />
          {/* <div className="flex justify-center gap-2 bg-gray-200 p-2">
          <Link to="/" className="[&.active]:font-bold">
            Home
          </Link>{" "}
          <Link to="/recipes" className="[&.active]:font-bold">
            Recipes
          </Link>
          <Link to="/about" className="[&.active]:font-bold">
            About
          </Link>
        </div> */}

          {/* <hr /> */}
          <Outlet />
          {/* <TanStackRouterDevtools /> */}
          <ReactQueryDevtools />
        </main>
        <Footer />
      </div>
    </>
  ),
});
