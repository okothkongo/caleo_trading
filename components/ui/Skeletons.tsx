import Container from "./Container";

const bar = "animate-pulse rounded-full bg-surface-2";

export function ProductGridSkeleton({ count = 10 }: { count?: number }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className="overflow-hidden rounded-2xl border border-line bg-surface">
          <div className="aspect-[3/4] animate-pulse bg-surface-2" />
          <div className="space-y-2 p-3">
            <div className={`${bar} h-2.5 w-1/2`} />
            <div className={`${bar} h-3.5 w-4/5`} />
            <div className={`${bar} h-3.5 w-1/3`} />
            <div className={`${bar} h-10 w-full`} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function PageHeaderSkeleton() {
  return (
    <div className="border-b border-line bg-gradient-to-b from-surface to-ink" aria-hidden="true">
      <Container className="space-y-3 py-6 md:py-10">
        <div className={`${bar} h-3 w-32`} />
        <div className={`${bar} h-9 w-56 md:h-12`} />
        <div className={`${bar} h-3.5 w-full max-w-md`} />
      </Container>
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <Container className="py-4 md:py-10" aria-hidden="true">
      <div className="grid gap-6 md:grid-cols-2 md:gap-10 lg:gap-16">
        <div className="aspect-[3/4] animate-pulse rounded-3xl bg-surface-2" />
        <div className="space-y-4">
          <div className={`${bar} h-3 w-24`} />
          <div className={`${bar} h-10 w-4/5`} />
          <div className={`${bar} h-3.5 w-1/2`} />
          <div className={`${bar} mt-6 h-8 w-40`} />
          <div className="flex gap-2">
            <div className="h-14 w-24 animate-pulse rounded-xl bg-surface-2" />
            <div className="h-14 w-24 animate-pulse rounded-xl bg-surface-2" />
          </div>
          <div className={`${bar} h-12 w-full`} />
        </div>
      </div>
    </Container>
  );
}
