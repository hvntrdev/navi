import { Home } from "@/components/brand";
import Snippet from "@/components/snippet";
export default function Docs() {
  return (
    <main className="guide">
      <Home />
      <h1>Install Navi</h1>
      <p>
        Start in <a href="/dashboard">your dashboard</a>. A sample workspace
        means account setup is unavailable on this host.
      </p>
      <h2>Connect your website</h2>
      <p>
        Create a business profile with the exact HTTPS address you manage. Ask
        the <a href="https://github.com/hvntrdev">pilot operator</a> to verify
        control of the domain. Share the host and business ID privately. Each
        origin needs its own installation.
      </p>
      <h2>Approve what visitors can see</h2>
      <p>
        In Knowledge, add products with a price, description and direct link.
        You can also import a public HTML page or plain text. Review each draft
        before approval. Approved content goes to OpenAI and may be shown
        verbatim to anyone. Refresh approvals every 90 days.
      </p>
      <h2>Try a real question</h2>
      <p>
        In Agent, save a greeting and choose Test saved knowledge. This uses
        your OpenAI quota. Appearance previews use sample questions. Ask about
        something missing from your catalog and check the response.
      </p>
      <h2>Place the script</h2>
      <p>
        Copy your unique snippet from Installation before the closing body tag.
        On React sites, load it once in the root layout using Next.js Script
        with the same src and data-business-id.
      </p>
      <Snippet />
      <p>
        Allow the Navi host for scripts, fonts, images and connections in your site policy. The
        widget uses styles in a shadow root. Check your content security policy
        in staging. Exclude payment, sensitive forms and account pages.
      </p>
      <h2>When help appears</h2>
      <p>
        Optional prompts appear on product, shop, services or pricing paths
        after your delay. They are capped at one per tab session. Use the
        launcher to open or close help. Reload for a new conversation.
      </p>
      <h2>Remove Navi</h2>
      <p>
        Remove the embed, request domain deactivation and delete the business in
        Overview if you no longer need its sources.
      </p>
    </main>
  );
}
