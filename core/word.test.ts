import { describe, expect, test } from "vitest";
import { validateHeadWord } from "./word";

describe("validateHeadWord", () => {
  const cases = [
    {
      name: "should return true when a valid word is given",
      given: "valid",
      toBe: true,
    },
    {
      name: "should return true when a valid word which includes whitespace is given",
      given: "valid word",
      toBe: true,
    },
    {
      name: "should return false when a japanese word is given",
      given: "GCシー",
      toBe: false,
    },
    {
      name: "should return false when an empty word is given",
      given: "  ",
      toBe: false,
    },
    {
      name: "should return false when an zenkaku space is given",
      given: "　",
      toBe: false,
    },
  ];
  test.for(cases)("$name", ({ given, toBe }) => {
    expect(validateHeadWord(given)).toBe(toBe);
  });
});
