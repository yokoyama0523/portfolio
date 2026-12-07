import { Skeleton } from "../components/ui/skeleton";
import { adminPage } from "../content/admin";

export function AdminLoading() {
  return (
    <div
      role="status"
      aria-label={adminPage.shell.loading}
      className="flex min-h-svh bg-sidebar font-got"
    >
      <div className="grid w-64 content-start gap-3 p-4 max-md:hidden">
        <Skeleton className="h-10 bg-line" />
        <Skeleton className="mt-4 h-8 bg-line" />
        <Skeleton className="h-8 bg-line" />
        <Skeleton className="h-8 bg-line" />
        <Skeleton className="h-8 bg-line" />
      </div>
      <div className="m-2 grid flex-1 content-start gap-6 bg-background p-6 shadow-sm max-md:m-0">
        <Skeleton className="h-8 w-60 bg-steel" />
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <Skeleton className="h-28 bg-steel" />
          <Skeleton className="h-28 bg-steel" />
          <Skeleton className="h-28 bg-steel" />
          <Skeleton className="h-28 bg-steel" />
        </div>
        <Skeleton className="h-80 bg-steel" />
      </div>
    </div>
  );
}
