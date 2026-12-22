import { z } from "zod";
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
  website,
} from "@/lib/access";
export const GET = route(async (req) => {
  const user = await identity(req);
  const { data, error } = await admin()
    .from("businesses")
    .select(fields)
    .eq("user_id", user)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return Response.json({ businesses: data });
});
export const POST = route(async (req) => {
  const user = await identity(req);
  const input = z
    .object({
      name: themeSchema.shape.name,
      website_url: z.string(),
      authorized: z.literal(true),
    })
    .strict()
    .parse(await body(req));
  const url = website(input.website_url);
  await reserve("new:" + user, 1440, 5);
  const { data, error } = await admin()
    .from("businesses")
    .insert({
      user_id: user,
      name: input.name,
      website_url: url.href,
      theme_color: "#235bfa",
      greeting_message:
        "Welcome to " + input.name + "! What can I help you find?",
    })
    .select(fields)
    .single();
  if (error) throw error;
  return Response.json({ business: data }, { status: 201 });
});
export const DELETE = route(async (req) => {
  const user = await identity(req);
  const { business_id } = z
    .object({ business_id: uuid })
    .strict()
    .parse(await body(req));
  await owned(business_id, user);
  const { error } = await admin()
    .from("businesses")
    .delete()
    .eq("id", business_id)
    .eq("user_id", user);
  if (error) throw error;
  return Response.json({ deleted: true });
});
