import "server-only";

/**
 * Provider-neutral AI layer. ONLY import this from server code (route handlers
 * under src/app/api/ai or server actions). The AI provider key is read from a
 * server-only environment variable and never reaches the browser.
 *
 * The provider is chosen in Stage 4; implement `generate` for it here and the
 * rest of the app does not need to change.
 */
export type AIMessage = { role: "system" | "user" | "assistant"; content: string };

export type AIRequest = {
  messages: AIMessage[];
  /** Upper bound on response length. */
  maxTokens?: number;
};

export type AIResult = { text: string };

export class AINotConfiguredError extends Error {
  constructor() {
    super("The AI provider has not been configured yet.");
  }
}

export function isAIConfigured() {
  return Boolean(process.env.AI_API_KEY);
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function generate(_request: AIRequest): Promise<AIResult> {
  if (!isAIConfigured()) throw new AINotConfiguredError();
  // Stage 4: call the selected model API here.
  throw new AINotConfiguredError();
}
