"use client";

import { useEffect, useState } from "react";
import { getAiSuggestions } from "@/app/actions";
import type { ContentItem } from "@/lib/types";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { ContentCard } from "./content-card";
import { Skeleton } from "../ui/skeleton";

function SuggestionSkeleton() {
  return (
    <div className="flex flex-col space-y-3">
      <Skeleton className="h-64 w-full rounded-lg" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="h-4 w-3/5" />
      </div>
    </div>
  );
}


export function AiSuggestions({
  currentContentId,
}: {
  currentContentId: string;
}) {
  const [result, setResult] = useState<{
    suggestions: ContentItem[];
    reasoning: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSuggestions() {
      setLoading(true);
      const res = await getAiSuggestions(currentContentId);
      setResult(res);
      setLoading(false);
    }
    fetchSuggestions();
  }, [currentContentId]);

  if (loading) {
    return (
       <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <SuggestionSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (!result || result.suggestions.length === 0) {
    return (
      <Card className="flex items-center justify-center p-8 text-center">
        <CardContent className="p-0">
          <p className="text-muted-foreground">
            {result?.reasoning || "No suggestions available at the moment."}
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div>
      <p className="mb-4 text-center text-muted-foreground italic max-w-2xl mx-auto">
        "{result.reasoning}"
      </p>
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {result.suggestions.map((item) => (
            <CarouselItem key={item.id} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
              <div className="p-1">
                <ContentCard item={item} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="ml-12" />
        <CarouselNext className="mr-12" />
      </Carousel>
    </div>
  );
}
