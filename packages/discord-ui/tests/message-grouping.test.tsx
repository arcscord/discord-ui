import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { groupedMessageFlags, groupedMessages } from "../../../fixtures/grouping";
import { ChannelView, DiscordUI, Message, MessageList } from "../src/index";

function articles(html: string): string[] {
  return html.match(/<article[\s\S]*?<\/article>/gu) ?? [];
}

it("groups consecutive messages from one author within seven minutes by default", () => {
  const html = renderToStaticMarkup(<DiscordUI locale="en-US" timeZone="UTC"><MessageList messages={groupedMessages} /></DiscordUI>);
  const rendered = articles(html);
  expect(rendered.map(article => article.includes("data-grouped=\"true\""))).toEqual([...groupedMessageFlags]);
  const continuation = rendered[1]!;
  expect(continuation).not.toContain("dui-message-header");
  expect(continuation).not.toContain("dui-avatar");
  expect(continuation).toContain("<span class=\"dui-sr-only\">Ada</span>");
  expect(continuation).toMatch(/<time class="dui-message-gutter-time" dateTime="2026-11-01T10:03:00.000Z" title="[^"]+">10:03 AM<\/time>/u);
  expect(continuation).toMatch(/<div class="dui-message-edited-content"><div class="dui-message-text">Same author, three minutes later<\/div><span class="dui-message-edited">\(edited\)<\/span><\/div>/u);
});

it("supports custom windows and disabling grouping", () => {
  const wide = renderToStaticMarkup(<DiscordUI timeZone="UTC"><MessageList messages={groupedMessages} groupWindowMinutes={15} /></DiscordUI>);
  expect(articles(wide)[3]).toContain("data-grouped=\"true\"");
  const disabled = renderToStaticMarkup(
    <DiscordUI timeZone="UTC">
      <ChannelView
        channel={{
          id: "c",
          name: "c",
          messages: [...groupedMessages],
        }}
        composer={false}
        groupWindowMinutes={0}
      />
    </DiscordUI>,
  );
  expect(disabled).not.toContain("data-grouped");
});

it("ignores manual grouping for replies", () => {
  const html = renderToStaticMarkup(<Message message={groupedMessages[5]!} grouped />);
  expect(html).not.toContain("data-grouped");
  expect(html).toContain("dui-message-header");
});
