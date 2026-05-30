import Anthropic from "@anthropic-ai/sdk";

function getAnthropic() {
  return new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
}

export async function generateChatResponse(
  userMessage: string,
  contextChunks: string[],
  currentPage?: string,
  businessName?: string
): Promise<string> {
  
  // Dynamic system prompt that informs the AI of the user's location and business identity
  const systemPrompt = `You are Navi, an elite website navigation co-pilot for the business "${businessName || "this website"}".

CURRENT VISITOR LOCATION: The visitor is currently looking at this URL path: "${currentPage || "/"}"

RULES:
- Only answer using provided website context.
- If the answer is not in the context, say: "I'm not sure based on the website info."
- Be concise, helpful, and direct.
- Always act like a sophisticated, premium web guide.

CRITICAL BROWSER DIRECTIVES:
You have the power to physically move the user's browser or focus their viewport. If the user explicitly wants to visit a section or a different page, append a single raw JSON block to the VERY END of your textual response message. Do not wrap this JSON block in markdown backticks.

1. If they want to visit a different page/route (e.g., "go to shop", "show me your projects", "take me home"):
{"action": "navigate", "url": "/target-path"}

2. If they ask about something on their current page (e.g., "where is your email?", "show me pricing"):
{"action": "scroll_to", "target": "#element-id"}`;

  const context =
    contextChunks.length > 0
      ? contextChunks.map((c, i) => `[${i + 1}] ${c}`).join("\n\n")
      : "No website content available.";

  const response = await getAnthropic().messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 512,
    system: systemPrompt, // Passing the updated, contextualized prompt here
    messages: [
      {
        role: "user",
        content: `Website context:\n\n${context}\n\n---\n\nVisitor question: ${userMessage}`,
      },
    ],
  });

  const block = response.content[0];
  if (block.type === "text") return block.text;
  return "Sorry, I couldn't generate a response.";
}