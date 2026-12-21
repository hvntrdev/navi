import { route } from "@/lib/access";
import { issue, widget } from "@/lib/widget";
export const OPTIONS = route(
  async (req) =>
    new Response(null, { status: 204, headers: (await widget(req)).headers }),
);
export const GET = route(async (req) => {
  const { id, origin, theme, headers } = await widget(req);
  return Response.json({ ...theme, token: issue(id, origin) }, { headers });
});
