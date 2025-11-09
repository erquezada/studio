import { ContentCard } from "./content-card";
import type { ContentItem } from "@/lib/types";

export function ContentGrid({ items }: { items: ContentItem[] }) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border text-center h-96">
        <h2 className="font-headline text-2xl font-semibold tracking-tight text-foreground">
          No Results Found
        </h2>
        <p className="mt-2 text-muted-foreground">
          Try adjusting your search or filter criteria.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((item) => (
        <ContentCard key={item.id} item={item} />
      ))}
    </div>
  );
}
