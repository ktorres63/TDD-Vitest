import { describe, it, expect } from "vitest";
import {capitalize} from "../src/capitalize.ts";
describe('capitalize', () => {
  it('capitalize the first letter', () =>{
    expect(capitalize("hello")).toBe("Hello")
  })
})