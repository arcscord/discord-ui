import type { GroupableMessage } from "../src/index";
import { describe, expect, it } from "vitest";
import { DEFAULT_MESSAGE_GROUP_WINDOW_MINUTES, groupMessages, messageDayKey, shouldGroupMessages } from "../src/index";

const author = { id: "author-1", displayName: "Example" };
const utc = { timeZone: "UTC" };

function at(timestamp: string, extra: Partial<GroupableMessage> = {}): GroupableMessage {
  return { author, timestamp, ...extra };
}

describe("shouldGroupMessages", () => {
  it("defaults to a seven-minute window", () => {
    expect(DEFAULT_MESSAGE_GROUP_WINDOW_MINUTES).toBe(7);
    expect(shouldGroupMessages(at("2026-11-01T10:00:00Z"), at("2026-11-01T10:07:00Z"), utc)).toBe(true);
    expect(shouldGroupMessages(at("2026-11-01T10:00:00Z"), at("2026-11-01T10:07:01Z"), utc)).toBe(false);
  });

  it("honours a custom window and disables grouping with zero", () => {
    const previous = at("2026-11-01T10:00:00Z");
    const current = at("2026-11-01T10:12:00Z");
    expect(shouldGroupMessages(previous, current, { ...utc, windowMinutes: 15 })).toBe(true);
    expect(shouldGroupMessages(previous, at("2026-11-01T10:00:10Z"), { ...utc, windowMinutes: 0 })).toBe(false);
  });

  it("breaks on author, reply, ephemeral, ordering and invalid timestamps", () => {
    const previous = at("2026-11-01T10:00:00Z");
    expect(shouldGroupMessages(undefined, previous, utc)).toBe(false);
    expect(shouldGroupMessages(previous, at("2026-11-01T10:01:00Z", {
      author: { id: "other", displayName: "Other" },
    }), utc)).toBe(false);
    expect(shouldGroupMessages(previous, at("2026-11-01T10:01:00Z", {
      reply: { messageId: "x", unavailable: true },
    }), utc)).toBe(false);
    expect(shouldGroupMessages(previous, at("2026-11-01T10:01:00Z", {
      reply: { kind: "interaction", author, commandName: "echo" },
    }), utc)).toBe(false);
    expect(shouldGroupMessages(at("2026-11-01T10:00:00Z", { ephemeral: true }), at("2026-11-01T10:01:00Z"), utc)).toBe(false);
    expect(shouldGroupMessages(previous, at("2026-11-01T10:01:00Z", { ephemeral: true }), utc)).toBe(false);
    expect(shouldGroupMessages(previous, at("2026-11-01T09:59:00Z"), utc)).toBe(false);
    expect(shouldGroupMessages(previous, at("not a date"), utc)).toBe(false);
    expect(shouldGroupMessages(at("2026-11-01T10:00:00"), at("2026-11-01T10:01:00Z"), utc)).toBe(false);
  });

  it("breaks at midnight in the display time zone", () => {
    const previous = at("2026-11-01T22:58:00Z");
    const current = at("2026-11-01T23:02:00Z");
    expect(shouldGroupMessages(previous, current, utc)).toBe(true);
    expect(shouldGroupMessages(previous, current, { timeZone: "Europe/Zurich" })).toBe(false);
    expect(messageDayKey(new Date("2026-11-01T23:02:00Z"), "Europe/Zurich")).toBe("2026-11-02");
  });
});

it("computes grouping flags for a list", () => {
  expect(groupMessages([
    at("2026-11-01T10:00:00Z"),
    at("2026-11-01T10:03:00Z"),
    at("2026-11-01T10:20:00Z"),
  ], utc)).toEqual([false, true, false]);
});
