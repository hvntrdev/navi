import assert from "node:assert/strict";
import test from "node:test";

test("verified origin to signed widget to tenant retrieval and validated stream, with mocked services", async (t) => {
  const id = "0d261250-fc74-4a4a-b48f-8cc1cd678d74";
  const source = "067277cc-0970-4a93-9d00-74b3c2fdb317";
  const origin = "https://shop.example.com";
  const base = "https://navi.example.com/api/";
  Object.assign(process.env, {
    NEXT_PUBLIC_SUPABASE_URL: "https://db.example.com",
    NEXT_PUBLIC_SUPABASE_ANON_KEY: "sample",
    SUPABASE_SERVICE_ROLE_KEY: "server-key",
    NAVI_WIDGET_SECRET: "y".repeat(32),
    OPENAI_API_KEY: "mock",
    OPENAI_BASE_URL: "https://provider.example.com/v1",
  });
  const calls: string[] = [];
  t.mock.method(
    globalThis,
    "fetch",
    async (raw: RequestInfo | URL, options?: RequestInit) => {
      const request = new Request(raw, options);
      const { pathname, searchParams } = new URL(request.url);
      const data = request.method === "POST" ? await request.json() : {};
      calls.push(pathname);
      switch (pathname) {
        case "/rest/v1/businesses":
          assert.equal(searchParams.get("verified"), "eq.true");
          assert.equal(searchParams.get("id"), "eq." + id);
          return Response.json([
            {
              id,
              website_url: origin,
              name: "Ridge",
              theme_color: "#151615",
              greeting_message: "Welcome",
              launcher_shape: "circle",
              proactive: true,
              dwell_seconds: 30,
              verified: true,
              user_id: "private",
            },
          ]);
        case "/rest/v1/rpc/navi_reserve":
          return Response.json(true);
        case "/v1/embeddings":
          return Response.json({
            data: [{ embedding: Buffer.alloc(1536 * 4).toString("base64") }],
          });
        case "/rest/v1/rpc/match_documents":
          assert.equal(data.match_business_id, id);
          assert.equal(data.query_embedding.length, 1536);
          return Response.json([{ id: source, similarity: 0.94 }]);
        case "/rest/v1/documents":
          assert.equal(searchParams.get("business_id"), "eq." + id);
          assert.match(searchParams.get("published_at") || "", /^gt\./);
          return Response.json([
            {
              id: source,
              title: "Shell",
              content_chunk: "Waterproof $189",
              kind: "product",
              url: origin + "/shell",
              image: null,
            },
          ]);
        case "/v1/chat/completions":
          assert.equal(data.response_format.type, "json_schema");
          return Response.json({
            choices: [
              {
                message: {
                  content: JSON.stringify({
                    action: "show_product",
                    ids: [source],
                  }),
                },
              },
            ],
          });
        case "/rest/v1/rpc/navi_record":
          assert.equal(data.tenant, id);
          assert.equal(data.recommended, true);
          return Response.json(null);
        default:
          throw Error("Unexpected dependency " + pathname);
      }
    },
  );
  const config = await import("../src/app/api/widget-config/route");
  const chat = await import("../src/app/api/chat/route");
  const configURL = base + "widget-config?business_id=" + id;
  const chatURL = base + "chat?business_id=" + id;
  const get = (origin: string) =>
    config.GET(new Request(configURL, { headers: { origin } }));
  assert.equal((await get("https://unverified.example.com")).status, 403);
  const response = await get(origin);
  assert.equal(response.status, 200);
  const theme = await response.json();
  assert.equal(theme.user_id, undefined);
  assert.equal(theme.website_url, undefined);
  assert.equal(response.headers.get("access-control-allow-origin"), origin);
  const post = (token: string) =>
    chat.POST(
      new Request(chatURL, {
        method: "POST",
        headers: {
          origin,
          "Content-Type": "application/json",
          authorization: "Bearer " + token,
        },
        body: JSON.stringify({ message: "Jacket for rain?" }),
      }),
    );
  assert.equal((await post("invalid")).status, 401);
  assert.equal(calls.includes("/v1/embeddings"), false);
  const result = await post(theme.token);
  assert.equal(result.status, 200);
  assert.match(await result.text(), /Waterproof \$189/);
  assert.ok(calls.includes("/rest/v1/rpc/navi_record"));
});
