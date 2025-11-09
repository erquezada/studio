import { allContent } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowLeft, Download, Eye, PlayCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { AiSuggestions } from "@/components/liberty-archive/ai-suggestions";
import { Suspense } from "react";

export async function generateStaticParams() {
  return allContent.map((item) => ({
    id: item.id,
  }));
}

function ContentPlayer({ item }: { item: NonNullable<typeof allContent[0]> }) {
  switch (item.type) {
    case "Audio":
      return (
        <audio controls className="w-full">
          <source src={item.file.url} type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
      );
    case "Movie":
      return (
        <video controls className="w-full rounded-lg">
          <source src={item.file.url} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      );
    case "Book":
    case "Sheet Music":
      return (
        <div className="flex gap-4">
          <Button asChild>
            <a href={item.file.url} target="_blank" rel="noopener noreferrer">
              <Eye className="mr-2 h-4 w-4" /> View {item.type}
            </a>
          </Button>
        </div>
      );
    default:
      return null;
  }
}

export default function ItemPage({ params }: { params: { id: string } }) {
  const item = allContent.find((p) => p.id === params.id);

  if (!item) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-20 border-b bg-background/80 px-4 py-2 backdrop-blur-sm">
        <Button variant="ghost" asChild>
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Library
          </Link>
        </Button>
      </header>

      <main className="mx-auto max-w-5xl p-4 sm:p-6 lg:p-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-1">
            <Card className="overflow-hidden shadow-lg">
              <div className="relative h-96 w-full">
                <Image
                  src={item.image.imageUrl}
                  alt={item.image.alt}
                  fill
                  className="object-cover"
                  data-ai-hint={item.image.imageHint}
                />
              </div>
            </Card>
            <Button asChild className="mt-4 w-full">
              <a href={item.file.url} download>
                <Download className="mr-2 h-4 w-4" /> Download ({item.file.format})
              </a>
            </Button>
          </div>

          <div className="md:col-span-2">
            <Badge variant="secondary">{item.type}</Badge>
            <h1 className="mt-2 font-headline text-4xl font-bold text-primary">
              {item.title}
            </h1>
            <p className="mt-2 text-xl text-muted-foreground">
              by {item.author}
            </p>
            <p className="text-md text-muted-foreground">Published in {item.date}</p>

            <Separator className="my-6" />

            <h2 className="font-headline text-2xl font-semibold">Description</h2>
            <p className="mt-2 text-lg leading-relaxed">
              {item.description}
            </p>
            
            <Separator className="my-6" />

            <div className="rounded-lg border bg-card p-4">
              <h2 className="font-headline text-2xl font-semibold">View Content</h2>
               <div className="mt-4">
                <ContentPlayer item={item} />
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-12" />

        <div>
          <h2 className="font-headline text-3xl font-semibold text-center mb-6">
            Suggested For You
          </h2>
          <Suspense fallback={<div className="text-center">Loading suggestions...</div>}>
            <AiSuggestions currentContentId={item.id} />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
