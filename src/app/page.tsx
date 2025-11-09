import { Suspense } from 'react';
import { allContent } from '@/lib/data';
import type { ContentItem, ContentType } from '@/lib/types';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/liberty-archive/logo';
import { FilterSidebar } from '@/components/liberty-archive/filter-sidebar';
import { ContentGrid } from '@/components/liberty-archive/content-grid';
import { Header } from '@/components/liberty-archive/header';
import { UploadDialog } from '@/components/liberty-archive/upload-dialog';

export default function Home({
  searchParams,
}: {
  searchParams?: {
    query?: string;
    type?: string | string[];
  };
}) {
  const query = searchParams?.query || '';
  const types = searchParams?.type
    ? Array.isArray(searchParams.type)
      ? (searchParams.type as ContentType[])
      : ([searchParams.type] as ContentType[])
    : [];

  const filteredContent = allContent.filter((item: ContentItem) => {
    const matchesQuery =
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.author.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase());
    const matchesType = types.length === 0 || types.includes(item.type);
    return matchesQuery && matchesType;
  });

  return (
    <SidebarProvider>
      <div className="min-h-screen">
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2">
              <Logo />
              <h1 className="text-2xl font-headline text-sidebar-primary">
                My Personal Library
              </h1>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <Suspense fallback={<div>Loading filters...</div>}>
              <FilterSidebar />
            </Suspense>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <Header>
            <UploadDialog />
          </Header>
          <main className="p-4 sm:p-6 lg:p-8">
            <ContentGrid items={filteredContent} />
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
