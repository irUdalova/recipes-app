import { Button } from "./Button";

type TPaginationParam = {
  totalPages: number;
  currentPage: number;
  setCurrentPage: (current: number) => void;
};

function getPageNumbers(currentPage: number, totalPages: number) {
  // If totalPages <= 7 show all
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: (number | "...")[] = [1, 2, 3];

  // Case: current page is less than 3
  if (currentPage <= 3) {
    pages.push("...");
    pages.push(totalPages);
    return pages;
  }

  // Case: current page is near the start and less than 5
  if (currentPage <= 5) {
    pages.push(4, 5);
    pages.push("...");
    pages.push(totalPages);
    return pages;
  }

  // Case: current page is near the end
  if (currentPage >= totalPages - 2) {
    pages.push("...");
    pages.push(totalPages - 2, totalPages - 1, totalPages);
    return pages;
  }

  // Case: current page is in the middle
  pages.push("...");
  pages.push(currentPage);
  pages.push("...");
  pages.push(totalPages);

  return pages;
}

export function Pagination({
  totalPages,
  currentPage,
  setCurrentPage,
}: TPaginationParam) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-2">
      {/* Previous */}
      <Button
        variant={"outline"}
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
      >
        ❮ Previous
      </Button>

      {/* Page numbers */}
      <div className="flex items-center gap-1">
        {getPageNumbers(currentPage, totalPages).map((page, index) => {
          if (page === "...") {
            return (
              <span key={`ellipsis-${index}`} className="px-2 text-gray-500">
                ...
              </span>
            );
          }

          if (typeof page !== "number") return null;
          const pageNumber = page;

          return (
            <Button
              key={pageNumber}
              variant={currentPage === pageNumber ? "active" : "outline"}
              onClick={() => setCurrentPage(pageNumber)}
            >
              {pageNumber}
            </Button>
          );
        })}
      </div>

      {/* Next */}
      <Button
        variant="outline"
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
      >
        Next ❯
      </Button>
    </div>
  );
}
