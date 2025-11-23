import { describe, it, expect } from "vitest";
import { caesarCipher } from "../src/caesarCipher.ts";

describe("Caesar Cipher", () => {
  
  it("test wrapping z - a", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
  });
  it("simple test", () => {
    expect(caesarCipher("abc", 3)).toBe("def");
  });
  it("simple test2", () => {
    expect(caesarCipher("ABC", 3)).toBe("DEF");
  });

  it("test case preservation", () => {
    expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
  });
    it("test case preservation2", () => {
    expect(caesarCipher("HELLo", 3)).toBe("KHOOr");
  });

  it("punctuation test", () => {
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
  });
});
