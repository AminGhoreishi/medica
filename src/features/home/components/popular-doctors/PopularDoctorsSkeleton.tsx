const SKELETON_ITEMS = [1, 2, 3, 4] as const;

export const PopularDoctorsSkeleton = () => {
  return (
    <section className="py-12 sm:py-16 overflow-hidden" dir="rtl">
      <div className="container mx-auto">
        <div className="text-center mb-8 sm:mb-10 flex flex-col items-center">
          <div className="h-8 w-52 sm:w-64 bg-slate-200 rounded-xl animate-pulse" />
          <div className="h-4 w-72 sm:w-96 bg-slate-100 rounded-lg mt-3 animate-pulse" />
        </div>

        <div className="relative w-full px-2 sm:px-4">
          <div className="overflow-hidden">
            <div className="flex -mr-4 py-2">
              {SKELETON_ITEMS.map((key) => (
                <div
                  key={key}
                  className="flex-[0_0_86%] sm:flex-[0_0_48%] md:flex-[0_0_34%] lg:flex-[0_0_26%] xl:flex-[0_0_25%] min-w-0 pr-4"
                >
                  <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] flex flex-col justify-between h-full">
                    <div>
                      <div className="w-full aspect-[4/3] rounded-2xl bg-slate-200 animate-pulse" />
                      <div className="h-5 w-32 bg-slate-200 rounded-md mx-auto mt-3.5 animate-pulse" />
                      <div className="h-4 w-24 bg-slate-100 rounded-md mx-auto mt-2 animate-pulse" />
                      <div className="h-3 w-28 bg-slate-100 rounded-md mx-auto mt-2 animate-pulse" />

                      <div className="my-3 border-t border-slate-100" />

                      <div className="flex flex-col gap-2.5">
                        <div className="h-3.5 w-3/4 bg-slate-100 rounded animate-pulse" />
                        <div className="h-3.5 w-1/2 bg-slate-100 rounded animate-pulse" />
                        <div className="h-3.5 w-4/5 bg-slate-100 rounded animate-pulse" />
                        <div className="h-3.5 w-2/3 bg-slate-100 rounded animate-pulse" />
                      </div>

                      <div className="my-3 border-t border-slate-100" />

                      <div className="flex flex-col gap-2">
                        <div className="h-3.5 w-14 bg-slate-200 rounded animate-pulse" />
                        <div className="flex flex-col gap-2">
                          <div className="flex justify-between items-center">
                            <div className="h-3 w-20 bg-slate-100 rounded animate-pulse" />
                            <div className="h-3 w-16 bg-slate-100 rounded animate-pulse" />
                          </div>
                          <div className="flex justify-between items-center">
                            <div className="h-3 w-16 bg-slate-100 rounded animate-pulse" />
                            <div className="h-3 w-16 bg-slate-100 rounded animate-pulse" />
                          </div>
                          <div className="flex justify-between items-center">
                            <div className="h-3 w-18 bg-slate-100 rounded animate-pulse" />
                            <div className="h-3 w-16 bg-slate-100 rounded animate-pulse" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="h-11 w-full bg-slate-200 rounded-xl mt-4 animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
