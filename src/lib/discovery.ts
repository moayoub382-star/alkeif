// Never send arbitrary referrer URLs, queries, link text or message content.
const sources = new Map([
  ["chatgpt.com", "chatgpt"], ["chat.openai.com", "chatgpt"],
  ["perplexity.ai", "perplexity"], ["www.perplexity.ai", "perplexity"],
  ["copilot.microsoft.com", "copilot"], ["gemini.google.com", "gemini"],
]);

export function referral(referrer: string): { page_referrer?: string; ai_source?: string } {
  try {
    const { protocol, hostname, origin } = new URL(referrer);
    if (protocol !== "https:" || origin !== "https://" + hostname) return {};
    const source = sources.get(hostname);
    if (source) return { page_referrer: origin, ai_source: source };
    // A Google or Bing referral alone does not identify an AI answer.
    if (["www.google.com", "google.com", "www.bing.com", "bing.com"].includes(hostname)) {
      return { page_referrer: origin };
    }
  } catch {
    // Empty for direct visits and many in-app browsers.
  }
  return {};
}

export function contactContext(path: string, birthday: boolean) {
  if (birthday) return "birthday";
  if (path === "/private-dining") return "private_event";
  if (path === "/events") return "sports";
  return "general";
}
