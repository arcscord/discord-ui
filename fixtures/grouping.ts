import type { MessageView } from "@arcscord/discord-ui-core";

const ada = { id: "ada", displayName: "Ada", color: "#57bfa0" };
const ben = { id: "ben", displayName: "Ben", color: "#b387df" };

function message(id: string, author: MessageView["author"], timestamp: string, content: string, extra: Partial<MessageView> = {}): MessageView {
  return {
    id,
    author,
    timestamp,
    body: { kind: "text", content },
    ...extra,
  } as MessageView;
}

/** Consecutive messages covering each grouping boundary, rendered in UTC. */
export const groupedMessages: readonly MessageView[] = [
  message("group-1", ada, "2026-11-01T10:00:00Z", "Group start"),
  message("group-2", ada, "2026-11-01T10:03:00Z", "Same author, three minutes later", { edited: true }),
  message("group-3", ada, "2026-11-01T10:10:00Z", "Exactly seven minutes later"),
  message("group-4", ada, "2026-11-01T10:20:00Z", "Ten minutes later starts a group"),
  message("group-5", ben, "2026-11-01T10:21:00Z", "Another author starts a group"),
  message("group-6", ben, "2026-11-01T10:22:00Z", "Replying starts a group", {
    reply: { messageId: "group-5", author: ben, content: "Another author starts a group" },
  }),
  message("group-7", ben, "2026-11-01T23:58:00Z", "Before midnight"),
  message("group-8", ben, "2026-11-02T00:01:00Z", "After midnight starts a group"),
];

export const groupedMessageFlags = [
  false,
  true,
  true,
  false,
  false,
  false,
  false,
  false,
] as const;
