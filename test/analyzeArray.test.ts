import { describe, it, expect } from "vitest";
import { analyzeArray } from "../src/analyzeArray.ts";

describe("analyzeArray", () => {
  it("should analyze a normal array", () => {
    const result = analyzeArray([1, 8, 3, 4, 2, 6]);
    expect(result).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6
    });
  });

  it("should work with a single element array", () => {
    const result = analyzeArray([5]);
    expect(result).toEqual({
      average: 5,
      min: 5,
      max: 5,
      length: 1
    });
  });

  it("should work with negative numbers", () => {
    const result = analyzeArray([-5, -1, -10]);
    expect(result).toEqual({
      average: -16 / 3,
      min: -10,
      max: -1,
      length: 3
    });
  });

  it("should throw an error if the array is empty", () => {
    expect(() => analyzeArray([])).toThrow();
  });


});
