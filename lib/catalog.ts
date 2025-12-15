import tracks from "@/data/tracks.json";

export type Track = typeof tracks[number];

export function getTracks(): Track[] {
  return tracks as Track[];
}

export function getTrack(id: string): Track | undefined {
  return (tracks as Track[]).find(t => t.id === id);
}

export function searchTracks(q: string): Track[] {
  const query = q.trim().toLowerCase();
  if (!query) return getTracks();
  return getTracks().filter(t => {
    const hay = [
      t.id, t.title, t.artist,
      t.description,
      ...t.moods, ...t.genres, ...t.tags
    ].join(" ").toLowerCase();
    return hay.includes(query);
  });
}
