import type { ComponentHandlers, MessageInteractionHandlers, MessageView, ReactionToggleHandler, SelectValuesByMessage } from "@arcscord/discord-ui-core";
// Vue rendering adapted from the React adapter; see THIRD_PARTY_NOTICES.
import { messageDayKey, parseTimestamp, shouldGroupMessages } from "@arcscord/discord-ui-core";
import { defineRenderer } from "../../rendering";
import { Message } from "../message/message";

type MessageListPropsInput = ComponentHandlers & MessageInteractionHandlers<MouseEvent> & {
  selectValuesByMessage?: SelectValuesByMessage | undefined;
  onReactionToggle?: ReactionToggleHandler | undefined;
  onEphemeralDismiss?: ((messageId: string) => void) | undefined;
  messages: readonly MessageView[];
  showDateSeparators?: boolean;
  /** Groups consecutive messages from one author within this many minutes; `0` disables grouping. */
  groupWindowMinutes?: number | undefined;
  showThreadPreviews?: boolean | undefined;
  onThreadOpen?: ((id: string) => void) | undefined;
  activeThreadId?: string | undefined;
  availableThreadIds?: readonly string[] | undefined;
};
export type MessageListProps = MessageListPropsInput;
export type MessageListSlots = Record<string, never>;
export const MessageList = defineRenderer<MessageListProps, MessageListPropsInput, MessageListSlots>("MessageList", [
  "onUserClick",
  "onUserContextMenu",
  "onMentionClick",
  "onMentionContextMenu",
  "onMessageContextMenu",
  "onButtonClick",
  "onSelectChange",
  "onPremiumClick",
  "selectValuesByMessage",
  "onReactionToggle",
  "onEphemeralDismiss",
  "messages",
  "showDateSeparators",
  "groupWindowMinutes",
  "showThreadPreviews",
  "onThreadOpen",
  "activeThreadId",
  "availableThreadIds",
], [], (input, display) => {
  return () => {
    const { selectValuesByMessage, onEphemeralDismiss, onButtonClick, onSelectChange, onPremiumClick, onUserClick, onUserContextMenu, onMentionClick, onMentionContextMenu, onMessageContextMenu, messages, onReactionToggle, showDateSeparators = true, groupWindowMinutes, showThreadPreviews = true, onThreadOpen, activeThreadId, availableThreadIds } = input(true);
    const { locale, timeZone, labels } = display;
    const labelFormat = new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone });
    let previousDate: string | undefined;
    if (!messages.length)
      return <p class="dui-channel-empty">{labels.emptyChannel}</p>;
    return (
      <ol class="dui-message-list" aria-label={labels.messages}>
        {messages.map((message, index) => {
          const date = parseTimestamp(message.timestamp);
          const dateKey = date
            ? messageDayKey(date, timeZone)
            : undefined;
          const grouped = shouldGroupMessages(messages[index - 1], message, { windowMinutes: groupWindowMinutes, timeZone });
          const showDate = showDateSeparators && dateKey !== undefined && dateKey !== previousDate;
          previousDate = dateKey;
          return (
            <li key={message.id} class="dui-message-list-item" data-grouped={grouped || undefined}>
              {showDate && date
                ? <div class="dui-date-separator"><time datetime={dateKey}>{labelFormat.format(date)}</time></div>
                : null}
              <Message
                onEphemeralDismiss={onEphemeralDismiss}
                onButtonClick={onButtonClick}
                onSelectChange={onSelectChange}
                onPremiumClick={onPremiumClick}
                onUserClick={onUserClick}
                onUserContextMenu={onUserContextMenu}
                onMentionClick={onMentionClick}
                onMentionContextMenu={onMentionContextMenu}
                onMessageContextMenu={onMessageContextMenu}
                message={message}
                grouped={grouped}
                selectValues={selectValuesByMessage && Object.hasOwn(selectValuesByMessage, message.id)
                  ? selectValuesByMessage[message.id]
                  : undefined}
                onReactionToggle={onReactionToggle}
                showThreadPreview={showThreadPreviews}
                onThreadOpen={message.thread && (!availableThreadIds || availableThreadIds.includes(message.thread.id))
                  ? onThreadOpen
                  : undefined}
                activeThreadId={activeThreadId}
              />
            </li>
          );
        })}
      </ol>
    );
  };
});
export type MessageListEmits = import("../../public-component").EventsFromProps<MessageInteractionHandlers<MouseEvent>> & { "button-click": Parameters<NonNullable<MessageListProps["onButtonClick"]>>; "select-change": Parameters<NonNullable<MessageListProps["onSelectChange"]>>; "premium-click": Parameters<NonNullable<MessageListProps["onPremiumClick"]>>; "reaction-toggle": Parameters<NonNullable<MessageListProps["onReactionToggle"]>>; "ephemeral-dismiss": Parameters<NonNullable<MessageListProps["onEphemeralDismiss"]>>; "thread-open": Parameters<NonNullable<MessageListProps["onThreadOpen"]>> };
