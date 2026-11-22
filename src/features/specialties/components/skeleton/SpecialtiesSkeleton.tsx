export const SpecialtiesSkeleton = () => {
  return (
    <div className="flex flex-col gap-10 lg:gap-14 animate-pulse">
      <div className="flex flex-col items-center gap-3 max-w-xl mx-auto w-full">
        <div className="w-48 h-6 bg-slate-200 rounded-full" />
        <div className="w-72 sm:w-96 h-10 bg-slate-200 rounded-2xl" />
        <div className="w-full h-4 bg-slate-100 rounded-lg max-w-md" />
      </div>

      <div className="flex flex-col gap-4 max-w-4xl mx-auto w-full">
        <div className="w-full h-14 bg-slate-100 rounded-2xl" />
        <div className="flex gap-2 justify-center overflow-hidden">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="w-24 h-9 bg-slate-100 rounded-xl shrink-0" />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl border border-slate-100 p-6 flex flex-col gap-4 h-56"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 shrink-0" />
              <div className="flex flex-col gap-2 flex-1">
                <div className="w-28 h-5 bg-slate-100 rounded-md" />
                <div className="w-16 h-4 bg-slate-100 rounded-md" />
              </div>
            </div>
            <div className="w-full h-10 bg-slate-50 rounded-lg" />
            <div className="mt-auto pt-4 border-t border-slate-100 flex justify-between">
              <div className="w-24 h-4 bg-slate-100 rounded-md" />
              <div className="w-6 h-6 rounded-full bg-slate-100" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

