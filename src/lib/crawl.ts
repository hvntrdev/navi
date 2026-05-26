import Firecrawl from "@mendable/firecrawl-js";

function getFirecrawl() {
  return new Firecrawl({ apiKey: process.env.FIRECRAWL_API_KEY! });
}

export interface CrawledPage {
  url: string;
  markdown: string;
}

export async function crawlWebsite(url: string): Promise<CrawledPage[]> {
  const result = await getFirecrawl().crawl(url, {
    limit: 30,
    scrapeOptions: { formats: ["markdown"] },
  });

  const pages: CrawledPage[] = [];

  for (const page of result.data ?? []) {
    const markdown = page.markdown ?? "";
    if (markdown.trim().length > 100) {
      const meta = page.metadata as Record<string, string> | undefined;
      pages.push({
        url: meta?.sourceURL ?? meta?.url ?? url,
        markdown,
      });
    }
  }

  // Fallback: single-page scrape if crawl returns nothing
  if (pages.length === 0) {
    const scrape = await getFirecrawl().scrape(url, { formats: ["markdown"] });
    const markdown = scrape.markdown ?? "";
    if (markdown.trim().length > 0) {
      pages.push({ url, markdown });
    }
  }

  return pages;
}
