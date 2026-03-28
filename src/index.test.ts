import { describe, it, expect } from "vitest";
import { greet } from "./index.ts";

describe("greet", () => {
  it("returns a greeting", () => {
    expect(greet("world")).toBe("Hello, world!");
  });
});
