export function RecipeSkeleton() {
  return (
    <div className="relative aspect-[4/5] animate-pulse rounded-lg bg-gray-200 p-4 shadow">
      <div className="absolute top-0 right-0 m-6 h-[40px] w-[50px] rounded-lg bg-gray-300" />

      <div className="absolute right-0 bottom-0 left-0 p-6">
        <div className="mb-3 flex gap-2">
          <div className="inline-flex h-[20px] w-[60px] items-center rounded-full bg-gray-300 px-2.5 py-0.5" />
          <div className="inline-flex h-[20px] w-[60px] items-center rounded-full bg-gray-300 px-2.5 py-0.5" />
        </div>

        <div className="mt-1 h-6 w-3/4 rounded bg-gray-300" />
      </div>
    </div>
  );
}
