
import { Skeleton } from "../ui/skeleton";

export default function MovieSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton className="aspect-[2/3] w-full rounded-xl bg-surface-secondary" />
      <Skeleton className="h-4 w-3/4 bg-surface-secondary" />
      <Skeleton className="h-3 w-1/2 bg-surface-secondary" />
    </div>
  );
}
