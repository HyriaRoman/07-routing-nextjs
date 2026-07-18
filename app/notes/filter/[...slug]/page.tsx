import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";

import { fetchNotes } from "@/lib/api";
import Notes from "./Notes.client";
import { NoteTag } from "@/types/note";

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

export default async function Page({ params }: PageProps) {
  const queryClient = new QueryClient();
  const { slug } = await params;

  const tag = slug[0] === "all" ? null : slug[0] as NoteTag;

  await queryClient.prefetchQuery({
    queryKey: ["notes", "", 1, tag],
    queryFn: async () => {
      return await fetchNotes("", 1, tag);
    },
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Notes />
    </HydrationBoundary>
  );
}
