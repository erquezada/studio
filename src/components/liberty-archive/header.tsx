import { SidebarTrigger } from "@/components/ui/sidebar";
import { Logo } from "./logo";
import Link from "next/link";
import React from "react";

export function Header({ children }: { children?: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6 md:hidden">
      <SidebarTrigger />
      <Link href="/" className="flex items-center gap-2">
        <Logo className="text-primary" />
        <span className="font-headline text-xl font-semibold text-foreground">
          My Personal Library
        </span>
      </Link>
      <div className="ml-auto">{children}</div>
    </header>
  );
}
