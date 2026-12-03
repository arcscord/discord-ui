import { renderToString } from "@vue/server-renderer";
import { expect, it } from "vitest";
import { createSSRApp, h } from "vue";
import { groupedMessageFlags, groupedMessages } from "../../../fixtures/grouping";
import { ChannelView, DiscordUI, Message, MessageList } from "../src/index";

async function render(component: Parameters<typeof h>[0], props: Record<string, unknown>): Promise<string> {
  return renderToString(createSSRApp({
    render: () => h(DiscordUI, { locale: "en-US", timeZone: "UTC" }, {
      default: () => h(component, props),
    }),
  }));
}

function articles(html: string): string[] {
  return html.match(/<article[\s\S]*?<\/article>/gu) ?? [];
}

it("groups consecutive messages like the React adapter", async () => {
  const rendered = articles(await render(MessageList, { messages: groupedMessages }));
  expect(rendered.map(article => article.includes("data-grouped=\"true\""))).toEqual([...groupedMessageFlags]);
  const continuation = rendered[1]!;
  expect(continuation).not.toContain("dui-message-header");
  expect(continuation).not.toContain("dui-avatar");
  expect(continuation).toContain("<span class=\"dui-sr-only\">Ada</span>");
  expect(continuation).toMatch(/<time class="dui-message-gutter-time" datetime="2026-11-01T10:03:00.000Z" title="[^"]+">10:03 AM<\/time>/u);
  expect(continuation).toMatch(/<div class="dui-message-edited-content">(?:<!--[^>]*-->)*<div class="dui-message-text">(?:<!--[^>]*-->)*Same author, three minutes later(?:<!--[^>]*-->)*<\/div>(?:<!--[^>]*-->)*<span class="dui-message-edited">\(edited\)<\/span>(?:<!--[^>]*-->)*<\/div>/u);
});

it("supports custom windows, disabling and reply exemptions", async () => {
  expect(articles(await render(MessageList, { messages: groupedMessages, groupWindowMinutes: 15 }))[3]).toContain("data-grouped=\"true\"");
  expect(await render(ChannelView, {
    channel: { id: "c", name: "c", messages: groupedMessages },
    composer: false,
    groupWindowMinutes: 0,
  })).not.toContain("data-grouped");
  const reply = await render(Message, { message: groupedMessages[5], grouped: true });
  expect(reply).not.toContain("data-grouped");
  expect(reply).toContain("dui-message-header");
});
