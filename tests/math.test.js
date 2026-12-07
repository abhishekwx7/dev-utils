import { describe, it, expect } from "vitest";
import { add, subtract, multiply } from "../src/math";

describe("Math utilities", () => {
  it("should add two numbers", () => {
    expect(add(2, 3)).toBe(5);
  });

  it("should subtract two numbers", () => {
    expect(subtract(10, 4)).toBe(6);
  });

  it("should multiply two numbers", () => {
    expect(multiply(3, 4)).toBe(12);
  });
});
