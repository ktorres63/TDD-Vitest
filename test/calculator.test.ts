import { describe, it, expect } from "vitest";
import { Calculator } from "../src/calculator.ts";

describe("calculator", () => {
  it("add two numbers", () => {
    expect(Calculator.add(10,2)).toBe(12);
  });

  it("substract two numbers", () =>{
    expect(Calculator.substract(30,10)).toBe(20);
  })

  it("divide two numbers", () =>{
    expect(Calculator.divide(10,2)).toBe(5);
  })

  it("multiply two numbers", () =>{
    expect(Calculator.multiply(10,2)).toBe(20);
  })
});

