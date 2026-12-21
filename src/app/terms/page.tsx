import { Home } from "@/components/brand";
export default function Terms() {
  return (
    <main className="guide">
      <Home />
      <h1>Pilot terms</h1>
      <p>
        Draft for human legal review. The operator must finalize eligibility,
        responsibilities, liability, governing law and commercial terms before
        launch.
      </p>
      <h2>Business access</h2>
      <p>
        Only connect websites you control and material you have permission to
        share. Keep credentials private. Verify your approved information,
        destination pages, promotions and prices. Remove outdated information
        and explain data use to your visitors.
      </p>
      <h2>Shopping assistance</h2>
      <p>
        AI can select the wrong answer. Confirm details with the merchant before
        you buy. The merchant handles checkout, payment, bookings and returns.
        The Ridge store and sample bag are illustrative only.
      </p>
      <h2>Availability and pricing</h2>
      <p>
        The pilot has usage limits and may change or be suspended. Prices are
        proposals. Creating an account does not purchase a subscription.
        Connected providers may charge their account holders.
      </p>
      <h2>Questions</h2>
      <p>
        Read the <a href="/privacy">privacy notice</a> or contact the{" "}
        <a href="https://github.com/hvntrdev">project owner</a>.
      </p>
    </main>
  );
}
