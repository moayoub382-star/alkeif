import { describe, expect, it } from "vitest";
import { contactContext, referral } from "./discovery";

describe("Referral minimization", () => {
  it.each([
    ["chatgpt.com", "chatgpt"], ["www.perplexity.ai", "perplexity"],
    ["gemini.google.com", "gemini"], ["copilot.microsoft.com", "copilot"],
  ])("recognizes %s without sharing conversation identifiers", (host, source) => {
    expect(referral(`https://${host}/private?email=guest@example.org#secret`))
      .toEqual({ ai_source: source, page_referrer: "https://" + host });
  });
  it.each(["", "invalid", "https://chatgpt.com.example.org/", "https://unknown.example/"])(
    "discards unknown or untrusted referrers %s", value => expect(referral(value)).toEqual({})
  );
  it("does not infer AI answers from a search origin", () => {
    expect(referral("https://www.google.com/search?q=private")).toEqual({ page_referrer: "https://www.google.com" });
  });
  it("distinguishes explicit birthday actions from general inquiries", () => {
    expect(contactContext("/private-dining", true)).toBe("birthday");
    expect(contactContext("/private-dining", false)).toBe("private_event");
    expect(contactContext("/location-contact", false)).toBe("general");
    expect(contactContext("/events", false)).toBe("sports");
  });
});
