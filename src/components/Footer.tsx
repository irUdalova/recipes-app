import { Icon } from "./Icon";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="text-center">
          <p className="flex items-center justify-center gap-1 text-gray-600">
            © {new Date().getFullYear()} RecipeApp. Built with{" "}
            <Icon
              name="favorite"
              className="text-emerald-600"
              filled={true}
              size="18"
            />{" "}
            by{" "}
            <a
              href="https://github.com/irUdalova"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-emerald-600 hover:text-emerald-700"
            >
              irUdalova
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
