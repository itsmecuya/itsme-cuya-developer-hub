export function PageSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading view"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="space-y-4 border-b border-[#1F212D] pb-8">
        <div className="h-3 w-32 bg-[#1F212D]" />
        <div className="h-10 w-72 bg-[#13141C] border border-[#1F212D]" />
        <div className="h-4 w-full max-w-xl bg-[#13141C]" />
      </div>
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="h-40 border border-[#1F212D] bg-[#13141C]" />
        <div className="h-40 border border-[#1F212D] bg-[#13141C]" />
        <div className="h-40 border border-[#1F212D] bg-[#13141C]" />
      </div>
    </div>
  );
}
