import { readFile } from "node:fs/promises";
import path from "node:path";
import { isAuthenticated } from "@/lib/auth";
import { memories } from "@/lib/memories";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAuthenticated())) return new Response("Unauthorized", { status: 401, headers: { "Cache-Control": "no-store" } });
  const { id } = await params;
  if (id === "rose-portrait") {
    try {
      const data = await readFile(path.join(process.cwd(), "private", "memories", "rose-portrait.jpeg"));
      return new Response(new Uint8Array(data), { headers: { "Content-Type": "image/jpeg", "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" } });
    } catch { return new Response("Not found", { status: 404 }); }
  }
  const memory = memories.find((item) => item.id === id);
  if (!memory) return new Response("Not found", { status: 404 });
  try {
    const data = await readFile(path.join(process.cwd(), "private", "memories", memory.photo));
    return new Response(new Uint8Array(data), { headers: { "Content-Type": "image/jpeg", "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" } });
  } catch { return new Response("Not found", { status: 404 }); }
}
