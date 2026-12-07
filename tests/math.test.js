import { describe, it, expect } from "vitest";
import { add, subtract, multiply, divide } from "../src/math";

describe("Math utilities - edge cases", () => {
  it("should add negative numbers", () => {
    expect(add(-2, -3)).toBe(-5);
  });

  it("should add zero", () => {
    expect(add(5, 0)).toBe(5);
  });

  it("should subtract a larger number", () => {
    expect(subtract(3, 10)).toBe(-7);
  });

  it("should multiply by zero", () => {
    expect(multiply(5, 0)).toBe(0);
  });

  it("should multiply negative numbers", () => {
    expect(multiply(-3, -4)).toBe(12);
  });
});

describe("Division", () => {
  it("should divide two numbers", () => {
    expect(divide(10, 2)).toBe(5);
  });

  it("should throw an error when dividing by zero", () => {
    expect(() => divide(10, 0)).toThrow("Cannot divide by zero");
  });
});
