import { z } from "zod";
import {
  identity,
  route,
  body,
  uuid,
  owned,
  reserve,
  Problem,
} from "@/lib/access";
import { crawlWebsite } from "@/lib/crawl";
import { importDrafts } from "@/lib/knowledge";
export const POST = route(async (req) => {
  const user = await identity(req);
  const { business_id } = z
    .object({ business_id: uuid })
    .strict()
    .parse(await body(req));
  const b = await owned(business_id, user);
  if (!b.verified)
    throw new Problem(403, "Verify this domain before importing.");
  await reserve("crawl:" + user, 1440, 3);
  return importDrafts(b, {
    title: "Website excerpt",
    kind: "website",
    url: b.website_url,
    content: await crawlWebsite(b.website_url),
  });
});
