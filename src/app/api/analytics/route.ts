import { admin, identity, owned, route, uuid } from "@/lib/access";
export const GET = route(async (req) => {
  const user = await identity(req);
  const id = uuid.parse(new URL(req.url).searchParams.get("business_id"));
  await owned(id, user);
  const since = new Date(Date.now() - 29 * 86400000).toISOString().slice(0, 10);
  const { data, error } = await admin()
    .from("navi_daily")
    .select("responses,recommendations")
    .eq("business_id", id)
    .gte("day", since);
  if (error) throw error;
  let responses = 0,
    recommendations = 0;
  for (const day of data) {
    responses += day.responses;
    recommendations += day.recommendations;
  }
  return Response.json({ responses, recommendations });
});
