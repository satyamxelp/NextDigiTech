import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  AD_BUDGET_OPTIONS, BUDGET_OPTIONS, BUSINESS_TYPES, LANDING_SERVICES, PROJECT_BUDGET_OPTIONS, SERVICE_OPTIONS, TIME_SLOTS,
} from "@/lib/validation/options";

const read = (file: string) => readFileSync(new URL(`../hosting/${file}`, import.meta.url), "utf8");

describe("PHP hosting files", () => {
  it("contact.php offers the same choices as the form", () => {
    const php = read("contact.php");
    for (const option of [...SERVICE_OPTIONS, ...BUDGET_OPTIONS, ...TIME_SLOTS, ...BUSINESS_TYPES, ...AD_BUDGET_OPTIONS, ...PROJECT_BUDGET_OPTIONS, ...LANDING_SERVICES]) expect(php).toContain(`'${option}'`);
  });

  it("the WhatsApp bot lists every service within WhatsApp's 24-character limit", () => {
    const php = read("whatsapp-bot.php");
    for (const option of SERVICE_OPTIONS) {
      expect(php).toContain(`'${option}'`);
      expect(option.length).toBeLessThanOrEqual(24);
    }
  });
});
