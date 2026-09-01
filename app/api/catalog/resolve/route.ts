import { z } from "zod";
import { resolveStorefrontLines } from "@/lib/storefront/repository";

const selectionLineSchema = z.object({
  id: z.string().min(1).max(80),
  quantity: z.number().int().min(1).max(20),
}).strict();

const selectionRequestSchema = z.object({
  lines: z.array(selectionLineSchema).max(75),
}).strict();

export async function POST(request: Request): Promise<Response> {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "invalid_json" },
      { status: 400 },
    );
  }

  const parsed = selectionRequestSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: "invalid_selection" },
      { status: 400 },
    );
  }

  return Response.json(resolveStorefrontLines(parsed.data.lines), {
    headers: { "Cache-Control": "no-store" },
  });
}
