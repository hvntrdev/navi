import { Home } from "@/components/brand";
export default function Privacy() {
  return (
    <main className="guide">
      <Home />
      <h1>Privacy in the pilot</h1>
      <p>
        Draft for legal review. Operators must confirm their contact details,
        lawful basis, vendors, data locations and retention before accepting
        real visitors.
      </p>
      <h2>Sample experiences</h2>
      <p>
        The sample catalog and appearance previews run scripted examples in your
        browser. The setup form keeps your website address in tab storage until
        profile creation or the end of the tab session.
      </p>
      <h2>Accounts and knowledge</h2>
      <p>
        Supabase handles account sign-in, session cookies and storage of
        business profiles and drafts. Website imports fetch one authorized page.
        Only approved entries are sent for embedding and retrieval. Visitors can
        see these entries in full. An expired entry stays in the dashboard.
      </p>
      <h2>Visitor questions</h2>
      <p>
        The widget requests public configuration using your site origin and a
        business identifier. On a question, it sends your message, up to three
        previous questions and a broad page category to Navi. OpenAI can receive
        those questions, the business name and matching approved entries to
        choose an answer. Avoid personal, payment or sensitive information.
      </p>
      <p>
        Conversation text stays in page memory without a Navi transcript
        database. The invitation uses a tab storage flag. Navi stores time
        buckets, account or business identifiers and request counts for limits.
        Daily totals of public replies and recommendations are visible to the
        business. Your host and service providers may process network
        information such as IP addresses and retain logs under their own terms.
        Confirm those periods with the operator.
      </p>
      <h2>Access and deletion</h2>
      <p>
        Owners can unpublish or delete sources and remove a business in
        Overview. Account deletion and usage record cleanup require the
        operator. Contact the merchant where you used Navi or the{" "}
        <a href="https://github.com/hvntrdev">project owner</a> for a private
        contact channel. Do not post personal details publicly.
      </p>
    </main>
  );
}
