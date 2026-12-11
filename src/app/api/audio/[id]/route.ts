import { readFile } from "node:fs/promises";
import path from "node:path";
import { isAuthenticated } from "@/lib/auth";
import { memories } from "@/lib/memories";
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAuthenticated())) return new Response("Unauthorized", { status: 401 });
  const { id } = await params;
  if (id !== "story" && !memories.some((m) => m.id === id)) return new Response("Not found", { status: 404 });
  try {
    const data = await readFile(path.join(process.cwd(), "private", "audio", id === "story" ? "story.mp3" : `${id}.mp3`));
    return new Response(new Uint8Array(data), { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "private, no-store", "Accept-Ranges": "bytes" } });
  } catch { return new Response("Add an MP3 file to private/audio to use this track.", { status: 404 }); }
}
