"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import type { ContentType } from "@/lib/types";
import { Search } from "lucide-react";

const contentTypes: ContentType[] = ["Book", "Audio", "Sheet Music", "Movie"];

export function FilterSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("query") || "");
  const [selectedTypes, setSelectedTypes] = useState<Set<ContentType>>(
    new Set(searchParams.getAll("type") as ContentType[])
  );

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(name, value);
      return params.toString();
    },
    [searchParams]
  );
  
  const createQueryStringForTypes = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('type');
    selectedTypes.forEach(type => {
      params.append('type', type);
    });
    return params.toString();
  }, [searchParams, selectedTypes]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (query) {
      params.set("query", query);
    }
    selectedTypes.forEach(type => params.append("type", type));
    
    // Debounce router push
    const handler = setTimeout(() => {
      router.push(`${pathname}?${params.toString()}`);
    }, 300);

    return () => {
      clearTimeout(handler);
    };

  }, [query, selectedTypes, pathname, router]);

  const handleTypeChange = (type: ContentType) => {
    setSelectedTypes(prev => {
      const newTypes = new Set(prev);
      if (newTypes.has(type)) {
        newTypes.delete(type);
      } else {
        newTypes.add(type);
      }
      return newTypes;
    });
  };

  return (
    <div className="p-4 text-sidebar-foreground">
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-sidebar-foreground/50" />
        <Input
          placeholder="Search by keyword..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="bg-sidebar-accent border-sidebar-border pl-9 text-sidebar-foreground placeholder:text-sidebar-foreground/50"
        />
      </div>

      <div className="space-y-4">
        <h3 className="font-headline text-lg font-semibold text-sidebar-primary">
          Filter by Type
        </h3>
        <div className="space-y-3">
          {contentTypes.map((type) => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox
                id={type}
                checked={selectedTypes.has(type)}
                onCheckedChange={() => handleTypeChange(type)}
                className="border-sidebar-primary data-[state=checked]:bg-sidebar-primary data-[state=checked]:text-sidebar-primary-foreground"
              />
              <Label htmlFor={type} className="cursor-pointer">
                {type}
              </Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
