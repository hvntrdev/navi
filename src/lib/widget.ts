import { createHmac, timingSafeEqual } from "node:crypto";
import {
  admin,
  fields,
  Problem,
  themeSchema,
  uuid,
  website,
  type Business,
} from "./access";
export function widgetOrigin(site: string, origin: string | null) {
  if (!origin || website(site).origin !== origin)
    throw new Problem(403, "Site not authorized.");
  return origin;
}
export async function widget(req: Request) {
  const id = uuid.parse(new URL(req.url).searchParams.get("business_id"));
  const { data, error } = await admin()
    .from("businesses")
    .select(fields)
    .eq("id", id)
    .eq("verified", true)
    .maybeSingle();
  if (error) throw error;
  if (!data) throw new Problem(404, "Widget unavailable.");
  const business = data as unknown as Omit<Business, "user_id">;
  const origin = widgetOrigin(business.website_url, req.headers.get("origin"));
  const headers = {
    "Access-Control-Allow-Origin": origin,
    Vary: "Origin",
    "Access-Control-Allow-Headers": "Authorization, Content-Type",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Cache-Control": "no-store",
  };
  return { id, business, headers, origin, theme: themeSchema.parse(business) };
}
function signature(id: string, origin: string, expires: number) {
  const secret = process.env.NAVI_WIDGET_SECRET;
  if (!secret || secret.length < 32)
    throw new Problem(503, "Widget setup is incomplete.");
  return createHmac("sha256", secret)
    .update(JSON.stringify([id, origin, expires]))
    .digest("base64url");
}
// Public, short-lived capability. Never used for private reads or owner permissions.
export function issue(id: string, origin: string) {
  const expires = Date.now() + 3600000;
  return expires + "." + signature(id, origin, expires);
}
export function verify(id: string, origin: string, header: string | null) {
  const match = /^Bearer (\d{13})\.([\w-]{43})$/.exec(header || "");
  if (
    !match ||
    Number(match[1]) <= Date.now() ||
    !timingSafeEqual(
      Buffer.from(match[2]),
      Buffer.from(signature(id, origin, Number(match[1]))),
    )
  )
    throw new Problem(401, "Reload the page to restart this conversation.");
}
