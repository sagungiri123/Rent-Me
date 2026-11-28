const DELAY_CLASSES = ["", "skeleton-delay-1", "skeleton-delay-2"];

export function LoadingSkeleton({ variant, count = 6, label }) {
  const defaultLabel =
    variant === "listing-detail"
      ? "Loading room details"
      : variant === "listing-grid"
        ? "Loading verified room listings"
        : "Loading page content";

  return (
    <div role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">{label || defaultLabel}</span>
      {variant === "listing-grid" && <ListingGridSkeleton count={count} />}
      {variant === "listing-detail" && <ListingDetailSkeleton />}
      {variant === "page-frame" && <PageFrameSkeleton />}
    </div>
  );
}

function ListingGridSkeleton({ count }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {Array.from({ length: count }).map((_, idx) => {
        const delay = DELAY_CLASSES[idx % DELAY_CLASSES.length];
        return (
          <article
            key={idx}
            aria-hidden="true"
            className="flex flex-col bg-[#FFFFFF] border border-[#EAE6E0] rounded-2xl overflow-hidden"
          >
            {/* Photo container matching ListingCard aspect-[4/3] */}
            <div className="relative aspect-[4/3] bg-[#F7F5F2]">
              <div className={`w-full h-full skeleton-shimmer ${delay}`} />
              <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#FFFFFF]/85 border border-[#EAE6E0]" />
            </div>

            {/* Card body matching ListingCard p-6 proportions */}
            <div className="p-6 flex-1 flex flex-col gap-3.5">
              {/* Room type + location eyebrow */}
              <div className="flex items-center gap-2">
                <div className={`h-3 w-20 rounded-full skeleton-shimmer ${delay}`} />
                <div className="w-1 h-1 rounded-full bg-[#EAE6E0]" />
                <div className={`h-3 w-28 rounded-full skeleton-shimmer ${delay}`} />
              </div>

              {/* Editorial title (2-line reserve) */}
              <div className="space-y-2">
                <div className={`h-5 w-11/12 rounded-md skeleton-shimmer ${delay}`} />
                <div className={`h-5 w-2/3 rounded-md skeleton-shimmer ${delay}`} />
              </div>

              {/* College proximity */}
              <div className="flex items-center gap-2 pt-0.5">
                <div className={`w-3.5 h-3.5 rounded-full shrink-0 skeleton-shimmer ${delay}`} />
                <div className={`h-3 w-3/4 rounded-full skeleton-shimmer ${delay}`} />
              </div>

              {/* Amenities summary */}
              <div className={`h-3 w-5/6 rounded-full skeleton-shimmer ${delay}`} />

              {/* Footer price & availability row */}
              <div className="mt-auto pt-4 border-t border-[#F2EFEA] flex items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-1.5">
                  <div className={`h-5 w-24 rounded-md skeleton-shimmer ${delay}`} />
                  <div className={`h-3 w-12 rounded-full skeleton-shimmer ${delay}`} />
                </div>
                <div className={`h-3 w-16 rounded-full skeleton-shimmer ${delay}`} />
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function ListingDetailSkeleton() {
  return (
    <div aria-hidden="true" className="bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-24 space-y-10">
        {/* Back pill placeholder */}
        <div className="h-9 w-36 rounded-full border border-[#EAE6E0] skeleton-shimmer" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Gallery + Editorial Details */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <div className="aspect-[4/3] rounded-2xl border border-[#EAE6E0] overflow-hidden shadow-[0_18px_45px_-24px_rgba(26,26,26,0.12)]">
                <div className="w-full h-full skeleton-shimmer" />
              </div>
              <div className="grid grid-cols-4 gap-3">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="aspect-[4/3] rounded-xl border border-[#EAE6E0] overflow-hidden"
                  >
                    <div className="w-full h-full skeleton-shimmer" />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="h-7 w-40 rounded-md skeleton-shimmer" />
              <div className="space-y-2.5">
                <div className="h-4 w-full rounded-md skeleton-shimmer" />
                <div className="h-4 w-11/12 rounded-md skeleton-shimmer" />
                <div className="h-4 w-4/5 rounded-md skeleton-shimmer" />
              </div>
            </div>

            <div className="space-y-4">
              <div className="h-7 w-48 rounded-md skeleton-shimmer" />
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-11 rounded-xl border border-[#EAE6E0] skeleton-shimmer"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Pricing + Landlord Box */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#EAE6E0] rounded-2xl p-7 sm:p-8 space-y-6 shadow-[0_20px_50px_-24px_rgba(26,26,26,0.12)]">
              <div className="space-y-3">
                <div className="h-4 w-28 rounded-full skeleton-shimmer" />
                <div className="h-8 w-4/5 rounded-md skeleton-shimmer" />
                <div className="h-4 w-1/2 rounded-full skeleton-shimmer" />
              </div>

              <div className="pt-6 border-t border-[#F2EFEA] space-y-4">
                <div className="h-10 w-44 rounded-md skeleton-shimmer" />
                <div className="h-4 w-32 rounded-full skeleton-shimmer" />
              </div>

              <div className="pt-6 border-t border-[#F2EFEA] space-y-3">
                <div className="h-12 w-full rounded-full skeleton-shimmer" />
                <div className="h-12 w-full rounded-full skeleton-shimmer" />
              </div>
            </div>

            <div className="bg-[#F7F5F2] border border-[#EAE6E0] rounded-2xl p-6 flex items-center gap-4">
              <div className="w-14 h-14 rounded-full border border-[#EAE6E0] skeleton-shimmer shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-32 rounded-md skeleton-shimmer" />
                <div className="h-3 w-44 rounded-full skeleton-shimmer" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PageFrameSkeleton() {
  return (
    <div aria-hidden="true" className="bg-[#FFFFFF] min-h-[60vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
        <div className="space-y-3 pb-8 border-b border-[#EAE6E0]">
          <div className="h-8 w-64 rounded-md skeleton-shimmer" />
          <div className="h-4 w-96 rounded-full skeleton-shimmer" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="h-48 rounded-2xl border border-[#EAE6E0] bg-[#FFFFFF] p-6 space-y-4"
            >
              <div className="h-4 w-28 rounded-full skeleton-shimmer" />
              <div className="h-8 w-20 rounded-md skeleton-shimmer" />
              <div className="h-3 w-40 rounded-full skeleton-shimmer" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
