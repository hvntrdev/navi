// No public URL fetcher. Use the verified business import flow.
export function POST() {
  return Response.json(
    { error: "Sign in to import your verified site from Knowledge." },
    { status: 410 },
  );
}
