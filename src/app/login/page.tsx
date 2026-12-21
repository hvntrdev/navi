import Login from "./account";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const plan = String(params.plan || "");
  return (
    <Login
      signup={params.new === "1"}
      plan={["Starter", "Business", "Pro"].includes(plan) ? plan : ""}
      error={!!params.error}
    />
  );
}
