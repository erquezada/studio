import type { PlaceHolderImages } from "./placeholder-images";

export type ContentType = "Book" | "Audio" | "Sheet Music" | "Movie";

export type ContentItem = {
  id: string;
  title: string;
  author: string;
  type: ContentType;
  date: string;
  description: string;
  image: (typeof PlaceHolderImages)[number];
  file: {
    url: string;
    format: "PDF" | "MP3" | "MP4";
  };
};
