import { Link } from "@tanstack/react-router";
import { useLocation } from "@tanstack/react-router";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Recipes", href: "/recipes" },
  { name: "About", href: "/about" },
];

export function Navbar() {
  const pathname = useLocation({
    select: (location) => location.pathname,
  });

  return (
    <nav className="border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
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
              className="h-8 w-8 text-emerald-600"
            >
              <path d="M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z"></path>
              <path d="M6 17h12"></path>
            </svg>
            <span className="text-xl font-bold text-gray-900">RecipeApp</span>
          </Link>

          {/* Desktop Navigation */}
          {/* <div className="hidden items-center gap-8 md:flex">
            <Link to="/" className="[&.active]:font-bold">
              Home
            </Link>
            <Link to="/recipes" className="[&.active]:font-bold">
              Recipes
            </Link>
            <Link to="/about" className="[&.active]:font-bold">
              About
            </Link>
          </div> */}
          <div className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-medium transition-colors hover:text-emerald-600 ${
                  pathname === item.href ? "text-emerald-600" : "text-gray-700"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
