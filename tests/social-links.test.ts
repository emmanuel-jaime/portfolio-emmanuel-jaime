import { describe, expect, it } from "vitest";
import { siteConfig } from "@/data/site";

describe("social links", () => {
  it("uses public HTTPS profiles and professional email", () => {
    expect(siteConfig.github).toBe("https://github.com/emmanuel-jaime");
    expect(siteConfig.linkedin).toBe("https://www.linkedin.com/in/enrique-emmanuel-jaime/");
    expect(siteConfig.email).toMatch(/@gmail\.com$/);
  });
});
