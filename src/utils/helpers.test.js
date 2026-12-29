import { describe, expect, test, vi } from "vitest";

vi.mock("react-toastify", () => ({ toast: {} }));
const h = await import("./helpers.js");
const { authErrorMessage } = await import("./authErrors.js");
const { hasAnyRole, isExporter, isImporter } = await import("./roles.js");

describe("formatting", () => {
  test("money, including unknown currencies", () => {
    expect(h.formatMoney(1234.5, "USD")).toBe("$1,234.50");
    expect(h.formatMoney(3, "nope")).toBe("3.00 nope");
    expect(h.formatMoney(undefined)).toBe("$0.00");
  });
  test("quantity names the unit only when it helps", () => {
    expect(h.formatQuantity(1200, "unit")).toBe("1,200");
    expect(h.formatQuantity(40, "kg")).toBe("40 kg");
  });
  test("shouted categories are calmed, codes kept", () => {
    expect(h.tidyCase("ELECTRONICS")).toBe("Electronics");
    expect(h.tidyCase("UAE")).toBe("UAE");
    expect(h.tidyCase("Home goods")).toBe("Home goods");
  });
  test("paint ignores case", () => {
    expect(h.paintFor("Audio")).toBe(h.paintFor("AUDIO"));
  });
  test("only Unsplash links are resized", () => {
    expect(h.sizedImage("https://images.unsplash.com/a", 400)).toContain("w=400");
    expect(h.sizedImage("https://example.com/a.jpg", 400)).toBe("https://example.com/a.jpg");
    expect(h.sizedImage("not a link", 400)).toBe("");
  });
});

test("password rules", () => {
  expect(h.passwordProblem("Short1")).toMatch(/8/);
  expect(h.passwordProblem("alllowercase")).toMatch(/uppercase/);
  expect(h.passwordProblem("GoodEnough")).toBe("");
});

test("roles", () => {
  expect(isImporter({ role: "both" }) && isExporter({ role: "both" })).toBe(true);
  expect(isExporter({ role: "importer" })).toBe(false);
  expect(hasAnyRole(null, ["importer"])).toBe(false);
});

test("sign-in errors never show Firebase wording", () => {
  expect(authErrorMessage({ code: "auth/popup-closed-by-user" })).toBeNull();
  expect(authErrorMessage({ code: "auth/x", message: "Firebase: x" })).not.toMatch(/Firebase/);
});
