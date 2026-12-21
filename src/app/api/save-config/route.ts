import {
  admin,
  body,
  fields,
  identity,
  owned,
  reserve,
  route,
  themeSchema,
  uuid,
} from "@/lib/access";
export const POST = route(async (req) => {
  const user = await identity(req);
  const { business_id, ...settings } = themeSchema
    .extend({ business_id: uuid })
    .strict()
    .parse(await body(req));
  await owned(business_id, user);
  await reserve("edit:" + user, 1, 20);
  const { data, error } = await admin()
    .from("businesses")
    .update(settings)
    .eq("user_id", user)
    .eq("id", business_id)
    .select(fields)
    .single();
  if (error) throw error;
  return Response.json({ business: data });
});
