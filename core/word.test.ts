import { describe, expect, test } from "vitest";
import { validateHeadWord } from "./word";

describe("validateHeadWord", () => {
  const cases = [
    {
      name: "should return true when a valid word is given",
      given: "valid",
      toBe: undefined,
    },
    {
      name: "should return true when a valid word which includes whitespace is given",
      given: "valid word",
      toBe: undefined,
    },
    {
      name: "should return true when a japanese word is given",
      given: "GCシー",
      toBe: undefined,
    },
    {
      name: "should return false when an empty word is given",
      given: "  ",
      toBe: "見出し語を入力してください",
    },
    {
      name: "should return false when an zenkaku space is given",
      given: "　",
      toBe: "見出し語を入力してください",
    },
  ];
  test.for(cases)("$name", ({ given, toBe }) => {
    expect(validateHeadWord(given)).toBe(toBe);
  });
});
