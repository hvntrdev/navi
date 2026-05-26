import Anthropic from "@anthropic-ai/sdk";

function getAnthropic() {
  return new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
}

const SYSTEM_PROMPT = `You are Navi, an AI assistant embedded in a business website.

RULES:
- Only answer using provided website context
- If answer is not in context, say: "I'm not sure based on the website info."
- Be concise, helpful, and direct
- Always act like a helpful website guide`;

export async function generateChatResponse(
  userMessage: string,
  contextChunks: string[]
): Promise<string> {
  const context =
    contextChunks.length > 0
      ? contextChunks.map((c, i) => `[${i + 1}] ${c}`).join("\n\n")
      : "No website content available.";

  const response = await getAnthropic().messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 512,
    system: SYSTEM_PROMPT,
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
