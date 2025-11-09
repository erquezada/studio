import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { ContentItem } from "@/lib/types";
import { BookOpen, FileAudio, Film, Music } from "lucide-react";
import { Badge } from "../ui/badge";

const typeIcons = {
  Book: <BookOpen className="h-4 w-4" />,
  "Sheet Music": <Music className="h-4 w-4" />,
  Audio: <FileAudio className="h-4 w-4" />,
  Movie: <Film className="h-4 w-4" />,
};

export function ContentCard({ item }: { item: ContentItem }) {
  return (
    <Link href={`/item/${item.id}`} className="group">
      <Card className="h-full overflow-hidden transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="relative h-64 w-full">
            <Image
              src={item.image.imageUrl}
              alt={item.image.alt}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={item.image.imageHint}
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <Badge
                variant="secondary"
                className="absolute bottom-2 right-2 flex items-center gap-1.5"
              >
                {typeIcons[item.type]}
                {item.type}
              </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <CardTitle className="font-headline text-xl leading-tight group-hover:text-primary">
            {item.title}
          </CardTitle>
          <CardDescription className="mt-1 text-sm">
            {item.author} ({item.date})
          </CardDescription>
        </CardContent>
      </Card>
    </Link>
  );
}
