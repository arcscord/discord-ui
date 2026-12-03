import type { MessageMetadata } from "../model/message";
import { parseTimestamp } from "./timestamps";

/** Discord groups consecutive messages from one author sent within seven minutes. */
export const DEFAULT_MESSAGE_GROUP_WINDOW_MINUTES = 7;

export type GroupableMessage = Pick<MessageMetadata, "author" | "timestamp" | "reply" | "ephemeral">;

export type MessageGroupingOptions = {
  /** Maximum gap in minutes; `0` or a non-finite value disables grouping. */
  windowMinutes?: number | undefined;
  /** Time zone used to detect day boundaries, matching date separators. */
  timeZone: string;
};

const dayKeyFormats = new Map<string, Intl.DateTimeFormat>();

/** Stable `YYYY-MM-DD` key of a date in the given time zone. */
export function messageDayKey(date: Date, timeZone: string): string {
  let format = dayKeyFormats.get(timeZone);
  if (!format) {
    format = new Intl.DateTimeFormat("en-CA", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      timeZone,
    });
    dayKeyFormats.set(timeZone, format);
  }
  const parts = format.formatToParts(date);
  return ["year", "month", "day"].map(type => parts.find(part => part.type === type)?.value).join("-");
}

/**
 * Whether `current` continues the group started by `previous`: same author,
 * same day, within the window, no reply on `current` and neither ephemeral.
 */
export function shouldGroupMessages(previous: GroupableMessage | undefined, current: GroupableMessage, options: MessageGroupingOptions): boolean {
  const windowMinutes = options.windowMinutes ?? DEFAULT_MESSAGE_GROUP_WINDOW_MINUTES;
  if (!previous || !(windowMinutes > 0) || !Number.isFinite(windowMinutes))
    return false;
  if (previous.author.id !== current.author.id || current.reply || previous.ephemeral || current.ephemeral)
    return false;
  const before = parseTimestamp(previous.timestamp);
  const after = parseTimestamp(current.timestamp);
  if (!before || !after)
    return false;
  const gap = after.valueOf() - before.valueOf();
  return gap >= 0
    && gap <= windowMinutes * 60_000
    && messageDayKey(before, options.timeZone) === messageDayKey(after, options.timeZone);
}

/** Grouping flags for a list, one per message. */
export function groupMessages(messages: readonly GroupableMessage[], options: MessageGroupingOptions): boolean[] {
  return messages.map((message, index) => shouldGroupMessages(messages[index - 1], message, options));
}
