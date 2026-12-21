import { z } from "zod";
import { createClient } from "./supabase/server";
import { createAdminClient } from "./supabase/admin";
import { configured } from "./config";
import { siteURL } from "./site";
export const uuid = z.string().uuid();
export const fields =
  "id,name,website_url,theme_color,greeting_message,launcher_shape,proactive,dwell_seconds,verified";
export const themeSchema = z.object({
  name: z.string().trim().min(1).max(60),
  greeting_message: z.string().trim().min(1).max(220),
  theme_color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  launcher_shape: z.enum(["soft", "circle"]),
  proactive: z.boolean(),
  dwell_seconds: z.number().int().min(15).max(90),
});
export type Business = z.infer<typeof themeSchema> & {
  id: string;
  user_id: string;
  website_url: string;
  verified: boolean;
};
export class Problem extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}
export function route(handler: (req: Request) => Promise<Response>) {
  return async (req: Request) => {
    try {
      return await handler(req);
    } catch (e) {
      const issue =
        e instanceof Problem
          ? e
          : e instanceof z.ZodError
            ? new Problem(400, "Check the submitted fields.")
            : new Problem(
                503,
                "Service unavailable. Check setup and try again.",
              );
      return Response.json(
        { error: issue.message },
        { status: issue.status, headers: { "Cache-Control": "no-store" } },
      );
    }
  };
}
export async function body(req: Request, max = 4096) {
  if (!/^application\/json(?:;|$)/i.test(req.headers.get("content-type") || ""))
    throw new Problem(415, "Expected JSON.");
  const reader = req.body?.getReader();
  if (!reader) throw new Problem(400, "Missing request body.");
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > max) {
      await reader.cancel();
      throw new Problem(413, "Request too large.");
    }
    chunks.push(value);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString()) as unknown;
  } catch {
    throw new Problem(400, "Invalid JSON.");
  }
}
export function admin() {
  if (!configured || !process.env.SUPABASE_SERVICE_ROLE_KEY)
    throw new Problem(503, "Database setup is unavailable.");
  return createAdminClient();
}
export async function identity(req: Request) {
  const origin = req.headers.get("origin");
  if (
    origin &&
    origin !== new URL(process.env.NEXT_PUBLIC_APP_URL || req.url).origin
  )
    throw new Problem(403, "Access denied.");
  if (!configured) throw new Problem(401, "Sign in to continue.");
  const client = await createClient();
  const {
    data: { user },
    error,
  } = await client.auth.getUser();
  if (error || !user) throw new Problem(401, "Sign in to continue.");
  return user.id;
}
export async function owned(
  id: string,
  user: string,
  db = admin(),
): Promise<Business> {
  const { data, error } = await db
    .from("businesses")
    .select(`${fields},user_id` as const)
    .eq("id", uuid.parse(id))
    .eq("user_id", user)
    .maybeSingle();
  if (error) throw error;
  if (!data || data.user_id !== user || data.id !== id)
    throw new Problem(404, "Business not found.");
  return data;
}
export async function reserve(key: string, minutes: number, calls: number) {
  const { data, error } = await admin().rpc("navi_reserve", {
    scope_key: key,
    minutes,
    max_calls: calls,
  });
  if (error) throw error;
  if (data !== true)
    throw new Problem(429, "Usage limit reached. Please try again later.");
}
export function website(value: string) {
  try {
    return siteURL(value);
  } catch {
    throw new Problem(
      400,
      "Use a public HTTPS address with no credentials or query.",
    );
  }
}
export function sameSite(value: string, site: string) {
  const dest = website(value);
  if (dest.origin !== website(site).origin)
    throw new Problem(
      400,
      "Use the exact HTTPS host registered for your business.",
    );
  return dest.href;
}
