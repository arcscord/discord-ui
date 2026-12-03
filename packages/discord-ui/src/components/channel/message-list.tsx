import type { ComponentHandlers, MessageView, ReactionToggleHandler, SelectValuesByMessage } from "@arcscord/discord-ui-core";
import type { MessageInteractionHandlers } from "../../interactions";
import { messageDayKey, parseTimestamp, shouldGroupMessages } from "@arcscord/discord-ui-core";
import { useDisplayOptions } from "../display-context";
import { Message } from "../message/message";

export type MessageListProps = ComponentHandlers & MessageInteractionHandlers & {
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

export function MessageList({ onUserClick, onUserContextMenu, onMentionClick, onMentionContextMenu, onMessageContextMenu, selectValuesByMessage, onEphemeralDismiss, onButtonClick, onSelectChange, onPremiumClick, messages, onReactionToggle, showDateSeparators = true, groupWindowMinutes, showThreadPreviews = true, onThreadOpen, activeThreadId, availableThreadIds }: MessageListProps) {
  const { locale, timeZone, labels } = useDisplayOptions();
  const labelFormat = new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone });
  let previousDate: string | undefined;
  if (!messages.length)
    return <p className="dui-channel-empty">{labels.emptyChannel}</p>;
  return (
    <ol className="dui-message-list" aria-label={labels.messages}>
      {messages.map((message, index) => {
        const date = parseTimestamp(message.timestamp);
        const dateKey = date
          ? messageDayKey(date, timeZone)
          : undefined;
        const grouped = shouldGroupMessages(messages[index - 1], message, { windowMinutes: groupWindowMinutes, timeZone });
        const showDate = showDateSeparators && dateKey !== undefined && dateKey !== previousDate;
        previousDate = dateKey;
        return (
          <li key={message.id} className="dui-message-list-item" data-grouped={grouped || undefined}>
            {showDate && date
              ? <div className="dui-date-separator"><time dateTime={dateKey}>{labelFormat.format(date)}</time></div>
              : null}
            <Message
              onUserClick={onUserClick}
              onUserContextMenu={onUserContextMenu}
              onMentionClick={onMentionClick}
              onMentionContextMenu={onMentionContextMenu}
              onMessageContextMenu={onMessageContextMenu}
              onEphemeralDismiss={onEphemeralDismiss}
              onButtonClick={onButtonClick}
              onSelectChange={onSelectChange}
              onPremiumClick={onPremiumClick}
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
}
