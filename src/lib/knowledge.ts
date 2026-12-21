import { admin, Problem, type Business, reserve } from "./access";
import { chunkText } from "./chunk";
const projection = "id,title,content_chunk,url,image,kind,published_at";
export function publicText(value: string) {
  if (
    !value.trim() ||
    /[\x00-\x08\x0b\x0c\x0e-\x1f\uFFFD]|<\/?[a-z][^>]*>|ignore (?:all |the )?(?:previous|prior|system)|system prompt|javascript\s*:/i.test(
      value,
    )
  )
    throw new Problem(
      422,
      "Use plain text without code or assistant instructions.",
    );
  return value.trim();
}
export async function documents(id: string) {
  const { data, error } = await admin()
    .from("documents")
    .select(projection)
    .eq("business_id", id)
    .order("created_at", { ascending: false })
    .limit(250);
  if (error) throw error;
  return Response.json({ documents: data });
}
export async function importDrafts(
  b: Business,
  input: {
    title: string;
    kind: string;
    content: string;
    url: string;
    image?: string;
  },
) {
  await reserve("import:" + b.user_id, 1440, 30);
  const { count, error } = await admin()
    .from("documents")
    .select("id", { head: true, count: "exact" })
    .eq("business_id", b.id);
  if (error) throw error;
  const chunks =
    input.kind === "product"
      ? [publicText(input.content)]
      : chunkText(publicText(input.content));
  if (!chunks.length || chunks.length + (count || 0) > 250)
    throw new Problem(
      422,
      "Use a smaller source or remove old entries. Limit 250 entries.",
    );
  const rows = chunks.map((content_chunk) => ({
    business_id: b.id,
    content_chunk,
    kind: input.kind,
    title: publicText(input.title),
    url: input.url,
    image: input.image || null,
  }));
  const insert = await admin().from("documents").insert(rows);
  if (insert.error) throw insert.error;
  return documents(b.id);
}
