import { CardSkeleton } from "@/components/shared/skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen">
      {/* Hero skeleton */}
      <div className="section-padding pt-32">
        <div className="container-custom animate-pulse space-y-6">
          <div className="h-6 w-48 rounded-full bg-muted" />
          <div className="h-16 w-96 max-w-full rounded-lg bg-muted" />
          <div className="h-6 w-80 max-w-full rounded bg-muted" />
          <div className="h-6 w-64 rounded bg-muted" />
          <div className="flex gap-4 pt-4">
            <div className="h-12 w-36 rounded-lg bg-muted" />
            <div className="h-12 w-40 rounded-lg bg-muted" />
          </div>
        </div>
      </div>

      {/* Content skeleton */}
      <div className="section-padding">
        <div className="container-custom">
          <div className="mx-auto mb-16 h-10 w-48 rounded-lg bg-muted animate-pulse" />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
