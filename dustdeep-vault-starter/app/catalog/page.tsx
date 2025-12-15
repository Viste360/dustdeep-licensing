import { searchTracks } from "@/lib/catalog";
import CatalogClient from "./ui";

export default function CatalogPage({ searchParams }: { searchParams: { q?: string } }) {
  const q = searchParams?.q ?? "";
  const tracks = searchTracks(q);
  return <CatalogClient initialQuery={q} initialTracks={tracks} />;
}
