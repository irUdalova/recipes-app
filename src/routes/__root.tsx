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
          <Outlet />
          {/* <TanStackRouterDevtools /> */}
          <ReactQueryDevtools />
        </main>
        <Footer />
      </div>
    </>
  ),
});
