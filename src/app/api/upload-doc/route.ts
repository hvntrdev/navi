import { z } from "zod";
import {
  identity,
  route,
  body,
  uuid,
  owned,
  Problem,
  sameSite,
} from "@/lib/access";
import { importDrafts } from "@/lib/knowledge";
export const POST = route(async (req) => {
  const user = await identity(req);
  const input = z
    .object({
      business_id: uuid,
      title: z.string().trim().min(1).max(80),
      kind: z.enum(["file", "product", "note"]),
      content: z.string().min(1).max(16384),
      url: z.string().optional(),
      image: z.string().optional(),
    })
    .strict()
    .parse(await body(req, 35000));
  const b = await owned(input.business_id, user);
  if (Buffer.byteLength(input.content) > 16384)
    throw new Problem(413, "Use a text file up to 16 KB.");
  if (input.kind === "product" && (!input.url || input.content.length > 800))
    throw new Problem(
      400,
      "Products need a page URL and up to 800 characters.",
    );
  return importDrafts(b, {
    ...input,
    url: input.url ? sameSite(input.url, b.website_url) : b.website_url,
    image: input.image ? sameSite(input.image, b.website_url) : undefined,
  });
});
