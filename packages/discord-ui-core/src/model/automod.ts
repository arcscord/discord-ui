import type { MessageAuthor } from "./message";

export type AutoModActionView = { id: string; label: string };

/** The alert Discord's AutoMod posts for a flagged message. Display data only. */
export type AutoModAlertView = {
  id: string;
  /** The AutoMod system user. */
  author: MessageAuthor;
  /** Label of the verified system badge, such as "OFFICIAL"; omitted hides the badge. */
  badge?: string;
  /** Explicit ISO 8601 timestamp including a timezone. */
  timestamp: string;
  /** Sentence after the author name, as inline Markdown: "has blocked a message in <#id>". */
  summary: string;
  /** Author of the flagged message. */
  member: MessageAuthor;
  /** The flagged message, shown as plain text. */
  content: string;
  /** Part of `content` to highlight, matched without case. */
  matched?: string;
  /** Short facts under the message: keyword, rule, timeout. */
  details?: readonly string[];
  actions?: readonly AutoModActionView[];
};
