import { z } from "zod";
import {
  admin,
  identity,
  route,
  body,
  uuid,
  owned,
  reserve,
  Problem,
} from "@/lib/access";
import { documents, publicText } from "@/lib/knowledge";
import { createEmbedding } from "@/lib/embeddings";
export const GET = route(async (req) => {
  const user = await identity(req);
  const b = await owned(
    uuid.parse(new URL(req.url).searchParams.get("business_id")),
    user,
  );
  return documents(b.id);
});
export const POST = route(async (req) => {
  const user = await identity(req);
  const { business_id, id, action } = z
    .object({
      business_id: uuid,
      id: uuid,
      action: z.enum(["publish", "hide", "delete"]),
    })
    .strict()
    .parse(await body(req));
  const b = await owned(business_id, user);
  await reserve("knowledge:" + user, 1, 20);
  const db = admin();
  const { data, error } = await db
    .from("documents")
    .select("title,content_chunk")
    .eq("business_id", b.id)
    .eq("id", id)
    .maybeSingle();
  if (error || !data) throw new Problem(404, "Source unavailable.");
  let values = { published_at: null, embedding: null } as {
    published_at: string | null;
    embedding: number[] | null;
  };
  if (action === "publish") {
    if (data.content_chunk.length > 800)
      throw new Problem(422, "Split this entry into shorter notes.");
    await reserve("publish:" + user, 1440, 50);
    await reserve("all-publish", 1440, 500);
    const embedding = await createEmbedding(
      publicText(data.title + " " + data.content_chunk),
    );
    values = { published_at: new Date().toISOString(), embedding };
  }
  const table = db.from("documents");
  const result = await (
    action === "delete" ? table.delete() : table.update(values)
  )
    .eq("business_id", b.id)
    .eq("id", id);
  if (result.error) throw result.error;
  return documents(b.id);
});
