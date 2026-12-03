import { render } from "svelte/server";
import { expect, it } from "vitest";
import { groupedMessageFlags } from "../../../fixtures/grouping.js";
import GroupingFixture from "./GroupingFixture.svelte";

function articles(html: string): string[] {
  return html.match(/<article[\s\S]*?<\/article>/gu) ?? [];
}

it("groups consecutive messages like the React adapter", () => {
  const rendered = articles(render(GroupingFixture).body);
  expect(rendered.map(article => article.includes("data-grouped=\"true\""))).toEqual([...groupedMessageFlags]);
  const continuation = rendered[1]!;
  expect(continuation).not.toContain("dui-message-header");
  expect(continuation).not.toContain("dui-avatar");
  expect(continuation).toContain("<span class=\"dui-sr-only\">Ada</span>");
  expect(continuation).toMatch(/<time class="dui-message-gutter-time" datetime="2026-11-01T10:03:00.000Z" title="[^"]+">10:03 AM<\/time>/u);
  expect(continuation).toMatch(/<div class="dui-message-edited-content">(?:<!--[^>]*-->)*<div class="dui-message-text">(?:<!--[^>]*-->)*Same author, three minutes later(?:<!--[^>]*-->)*<\/div>(?:<!--[^>]*-->)*<span class="dui-message-edited">\(edited\)<\/span>(?:<!--[^>]*-->)*<\/div>/u);
});

it("supports custom windows, disabling and reply exemptions", () => {
  expect(articles(render(GroupingFixture, {
    props: { groupWindowMinutes: 15 },
  }).body)[3]).toContain("data-grouped=\"true\"");
  expect(render(GroupingFixture, {
    props: { mode: "channel", groupWindowMinutes: 0 },
  }).body).not.toContain("data-grouped");
  const reply = render(GroupingFixture, {
    props: { mode: "reply" },
  }).body;
  expect(reply).not.toContain("data-grouped");
  expect(reply).toContain("dui-message-header");
});
