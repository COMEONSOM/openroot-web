import { describe, expect, it } from "vitest";
import {
  COMPANY_NAME,
  OBLIQUE_AI_NAME,
  PRODUCT_WEBSITE_URL,
} from "./brandConfig";

describe("public brand configuration", () => {
  it("keeps the canonical company, product, and domain identifiers", () => {
    expect(COMPANY_NAME).toBe("Openroot Systems");
    expect(OBLIQUE_AI_NAME).toBe("Oblique AI");
    expect(PRODUCT_WEBSITE_URL).toBe("https://openrootsystems.in");
  });
});
