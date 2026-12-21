import {
  admin,
  body,
  identity,
  owned,
  reserve,
  route,
  uuid,
} from "@/lib/access";
import { widget, verify } from "@/lib/widget";
import { assist, prompt, stream } from "@/lib/chat";
export { OPTIONS } from "../widget-config/route";
export const POST = route(async (req) => {
  const input = prompt.parse(await body(req, 10000));
  const id = uuid.parse(new URL(req.url).searchParams.get("business_id"));
  async function authorize() {
    if (input.preview)
      return { business: await owned(id, await identity(req)), headers: {} };
    const w = await widget(req);
    verify(id, w.origin, req.headers.get("authorization"));
    return w;
  }
  const { business, headers } = await authorize();
  await reserve("chat-minute:" + id, 1, 15);
  await reserve("chat-day:" + id, 1440, 150);
  await reserve("all-chat", 1440, 1500);
  const answer = await assist(business, input);
  if (!input.preview) {
    const { error } = await admin().rpc("navi_record", {
      tenant: id,
      recommended: answer.items.length > 0,
    });
    if (error) console.error("Unable to record response count.");
  }
  return stream(answer, headers);
});
