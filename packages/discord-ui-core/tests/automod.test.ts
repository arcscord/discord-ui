import { describe, expect, it } from "vitest";
import { splitAutoModMatch } from "../src/utils/automod.js";

describe("splitAutoModMatch", () => {
  it("highlights every occurrence without case and treats the keyword literally", () => {
    expect(splitAutoModMatch("TA GUEULE (ta gueule)", "ta gueule")).toEqual([
      { text: "TA GUEULE", matched: true },
      { text: " (", matched: false },
      { text: "ta gueule", matched: true },
      { text: ")", matched: false },
    ]);
    expect(splitAutoModMatch("a.b axb", "a.b")).toEqual([
      { text: "a.b", matched: true },
      { text: " axb", matched: false },
    ]);
    expect(splitAutoModMatch("hello", undefined)).toEqual([
      { text: "hello", matched: false },
    ]);
  });
});
