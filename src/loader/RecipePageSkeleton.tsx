export function RecipePageSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-4xl animate-pulse">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-3 flex gap-2">
            <div className="inline-flex h-[20px] w-[60px] items-center rounded-full bg-gray-300 px-2.5 py-0.5" />
            <div className="inline-flex h-[20px] w-[60px] items-center rounded-full bg-gray-300 px-2.5 py-0.5" />
          </div>

          <div className="mb-4 h-8 w-1/4 rounded bg-gray-300" />
        </div>

        {/* Image */}
        <div className="mb-8 aspect-video rounded-lg">
          <div className="h-full w-full items-center rounded-lg bg-gray-300" />
        </div>

        {/* Add to Kitchen Button */}
        <div className="mb-8">
          <div className="h-10 w-1/4 rounded bg-gray-300" />
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Ingredients */}
          <div className="h-120 rounded-lg bg-gray-200">
            <div className="p-6">
              <div className="mt-1 h-6 w-3/4 rounded bg-gray-300" />
            </div>
          </div>

          {/* Instructions */}
          <div className="h-120 rounded-lg bg-gray-200">
            <div className="p-6">
              <div className="mt-1 h-6 w-3/4 rounded bg-gray-300" />
            </div>
          </div>
        </div>

        {/* YouTube Video Link */}
        <div className="mt-8 rounded-lg bg-gray-200">
          <div className="p-6">
            <div className="mb-4 h-6 w-1/4 rounded bg-gray-300" />
            <div className="h-10 w-1/5 rounded bg-gray-300" />
          </div>
        </div>
      </div>
    </div>
  );
}
