import { describe, expect, it } from "vitest";

import { buildMailto, contactSchema } from "@/lib/contact";

describe("contact form", () => {
  it("addresses the message to Soniya with the subject and sender included", () => {
    const link = buildMailto("soniyamadugula@gmail.com", {
      name: "Peter",
      email: "peter@example.com",
      subject: "Team up?",
      message: "Hello & welcome",
    });
    expect(link.startsWith("mailto:soniyamadugula@gmail.com?subject=Team%20up%3F&body=")).toBe(
      true,
    );
    const body = decodeURIComponent(link.split("&body=")[1] ?? "");
    expect(body).toContain("Hello & welcome");
    expect(body).toContain("Peter (peter@example.com)");
  });

  it("rejects an empty message and a bad email", () => {
    const result = contactSchema.safeParse({
      name: "A",
      email: "nope",
      subject: "S",
      message: " ",
    });
    expect(result.success).toBe(false);
  });
});
