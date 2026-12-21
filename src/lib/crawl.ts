import { lookup } from "node:dns/promises";
import { get } from "node:https";
import ipaddr from "ipaddr.js";
import { convert } from "html-to-text";
import { Problem, website } from "./access";

export function isPublic(address: string) {
  try {
    return ipaddr.parse(address).range() === "unicast";
  } catch {
    return false;
  }
}
// Single authorized page only. Pin a checked IPv4 address to prevent DNS rebinding.
// Never forward cookies, credentials or redirects, even within a host.
export async function crawlWebsite(value: string) {
  const url = website(value);
  const records = await lookup(url.hostname, { all: true });
  const target = records.find((r) => r.family === 4);
  if (!target || records.some((r) => !isPublic(r.address)))
    throw new Problem(400, "This website address is unavailable.");
  const html = await new Promise<string>((resolve, reject) => {
    const req = get(
      url,
      {
        agent: false,
        family: 4,
        lookup: (_name, _opts, done) => done(null, target.address, 4),
        signal: AbortSignal.timeout(8000),
        headers: {
          Accept: "text/html",
          "Accept-Encoding": "identity",
          "User-Agent": "Navi/2 authorized import",
        },
      },
      (res) => {
        if (
          res.statusCode !== 200 ||
          !/^text\/html\b/i.test(res.headers["content-type"] || "") ||
          res.headers["content-encoding"]
        ) {
          res.destroy();
          reject(
            new Problem(
              422,
              "Enter the final public HTML page. Redirects are disabled.",
            ),
          );
          return;
        }
        let n = 0;
        const chunks: Buffer[] = [];
        res.on("data", (c) => {
          n += c.length;
          if (n > 512000)
            res.destroy(new Problem(413, "Website page too large."));
          else chunks.push(c);
        });
        res.on("error", reject);
        res.on("end", () => resolve(Buffer.concat(chunks).toString()));
      },
    );
    req.on("error", reject);
  });
  return convert(html, {
    wordwrap: false,
    selectors: [
      { selector: "img", format: "skip" },
      { selector: "a", options: { ignoreHref: true } },
      { selector: "form", format: "skip" },
    ],
  }).slice(0, 16000);
}
