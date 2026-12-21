export function siteURL(value: string) {
  const raw = value.trim();
  if (!raw || raw.length > 256 || /[\s\\?#@]/.test(raw))
    throw Error("Enter a public HTTPS address without query parameters.");
  const u = new URL(raw.includes("://") ? raw : "https://" + raw);
  if (
    u.protocol !== "https:" ||
    u.port ||
    u.username ||
    u.password ||
    !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(
      u.hostname,
    ) ||
    /\.(localhost|local|internal|lan|test|invalid|onion|home|arpa|example)$/.test(
      u.hostname,
    )
  )
    throw Error("Invalid website");
  return u;
}
