import { describe, it, expect } from "vitest";
import {reverseString} from "../src/reverseString.ts";
describe('reverse String', () => {
  it('reverse the string', () =>{
    expect(reverseString("hello")).toBe("olleh")
  })
})