import type { ComponentHandlers, MessageInteractionHandlers, MessageView, ReactionToggleHandler, SelectValues } from "@arcscord/discord-ui-core";
import { parseTimestamp } from "@arcscord/discord-ui-core";
import { defineRenderer } from "../../rendering";
// Vue rendering adapted from the React adapter; see THIRD_PARTY_NOTICES.
import { provideMentionInteractions } from "../../utility-context";
import { Avatar } from "../author/avatar";
import { MessageComponents } from "../components-v2/message-components";
import { File } from "../components-v2/primitives";
import { Markdown } from "../content/markdown";
import { Embed } from "../embed/embed";
import { Audio } from "../media/audio";
import { MediaGallery } from "../media/media-gallery";
import { Sticker } from "../media/sticker";
import { ThreadPreview } from "../thread/thread-preview";
import { MessageContent } from "./message-content";
import { MessageFrame } from "./message-frame";
import { MessageHeader } from "./message-header";
import { Reactions } from "./reactions";
import { ReplyPreview } from "./reply-preview";

type MessagePropsInput = ComponentHandlers & MessageInteractionHandlers<MouseEvent> & {
  onReactionToggle?: ReactionToggleHandler | undefined;
  message: MessageView;
  selectValues?: SelectValues | undefined;
  onEphemeralDismiss?: ((messageId: string) => void) | undefined;
  onThreadOpen?: ((id: string) => void) | undefined;
  activeThreadId?: string | undefined;
  showThreadPreview?: boolean | undefined;
  /** Continues the previous message's group: hides the avatar and header. Ignored for replies. */
  grouped?: boolean | undefined;
};
export type MessageProps = MessagePropsInput;
export type MessageSlots = Record<string, never>;
export const Message = defineRenderer<MessageProps, MessagePropsInput, MessageSlots>("Message", [
  "onUserClick",
  "onUserContextMenu",
  "onMentionClick",
  "onMentionContextMenu",
  "onMessageContextMenu",
  "onButtonClick",
  "onSelectChange",
  "onPremiumClick",
  "onReactionToggle",
  "message",
  "selectValues",
  "onEphemeralDismiss",
  "onThreadOpen",
  "activeThreadId",
  "showThreadPreview",
  "grouped",
], [], (input, display) => {
  provideMentionInteractions(() => input());
  return () => {
    const { message, selectValues, onEphemeralDismiss, onReactionToggle, onThreadOpen, activeThreadId, showThreadPreview = true, grouped: requestedGrouped = false, onButtonClick, onSelectChange, onPremiumClick, onUserClick, onUserContextMenu, onMessageContextMenu } = input(true);
    const { referenceTime: reference, labels, locale, timeZone } = display;
    const referenceTime = reference ?? message.timestamp;
    const grouped = requestedGrouped && !message.reply;
    const edited = message.edited
      ? <span class="dui-message-edited">{labels.edited}</span>
      : null;
    const content = message.body.kind === "markdown"
      ? <Markdown content={message.body.content} referenceTime={referenceTime} />
      : message.body.kind === "text"
        ? <MessageContent content={message.body.content} />
        : null;
    const date = grouped
      ? parseTimestamp(message.timestamp)
      : undefined;
    return (
      <MessageFrame
        onContextMenu={onMessageContextMenu
          ? event => onMessageContextMenu(message, event)
          : undefined}
        ephemeral={message.ephemeral === true}
        mentioned={message.mentioned === true}
        hasThread={showThreadPreview && Boolean(message.thread)}
        grouped={grouped}
        v-slots={{
          reply: () => message.reply
            ? <ReplyPreview onUserClick={onUserClick} onUserContextMenu={onUserContextMenu} reply={message.reply} />
            : undefined,
          avatar: () => grouped
            ? (
                <>
                  <span class="dui-sr-only">{message.author.displayName}</span>
                  {date
                    ? <time class="dui-message-gutter-time" datetime={date.toISOString()} title={new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short", timeZone }).format(date)}>{new Intl.DateTimeFormat(locale, { timeStyle: "short", timeZone }).format(date)}</time>
                    : null}
                </>
              )
            : <Avatar tabIndex={-1} onUserClick={onUserClick} onUserContextMenu={onUserContextMenu} author={message.author} />,
          header: () => grouped
            ? undefined
            : <MessageHeader onUserClick={onUserClick} onUserContextMenu={onUserContextMenu} author={message.author} timestamp={message.timestamp} />,
          footer: () => (
            <>
              {showThreadPreview && message.thread
                ? (
                    <ThreadPreview
                      thread={message.thread}
                      onUserClick={onUserClick}
                      onUserContextMenu={onUserContextMenu}
                      {...(onThreadOpen
                        ? { onOpen: onThreadOpen }
                        : {})}
                      active={activeThreadId === message.thread.id}
                    />
                  )
                : null}
              {message.ephemeral
                ? (
                    <div class="dui-ephemeral-notice">
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" stroke="currentColor" stroke-width="2" />
                        <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2" />
                        <path d="m4 21 16-18" stroke="currentColor" stroke-width="2" />
                      </svg>
                      <span>{labels.ephemeralNotice}</span>
                      {onEphemeralDismiss
                        ? (
                            <>
                              <span aria-hidden="true">·</span>
                              <button type="button" class="dui-ephemeral-dismiss" onClick={() => onEphemeralDismiss(message.id)}>{labels.dismissMessage}</button>
                            </>
                          )
                        : null}
                    </div>
                  )
                : null}
            </>
          ),
        }}
      >
        {message.body.kind === "components-v2"
          ? (
              <>
                <MessageComponents messageId={message.id} selectValues={selectValues} components={message.body.components} referenceTime={referenceTime} onButtonClick={onButtonClick} onSelectChange={onSelectChange} onPremiumClick={onPremiumClick} />
                {edited}
              </>
            )
          : message.edited
            ? (
                <div class="dui-message-edited-content">
                  {content}
                  {edited}
                </div>
              )
            : content}
        {message.media?.length
          ? <MediaGallery items={message.media} />
          : null}
        {message.attachments?.map(file => file.kind === "audio"
          ? <Audio key={file.id} audio={file} />
          : <File key={file.id} file={file} />)}
        {message.stickers?.map(sticker => <Sticker key={sticker.id} sticker={sticker} />)}
        {message.embeds?.map(embed => <Embed key={embed.id} embed={embed} referenceTime={referenceTime} />)}
        {message.components?.length
          ? <MessageComponents messageId={message.id} selectValues={selectValues} components={message.components} onButtonClick={onButtonClick} onSelectChange={onSelectChange} onPremiumClick={onPremiumClick} />
          : null}
        {message.reactions?.length
          ? (
              <Reactions
                reactions={message.reactions}
                onToggle={onReactionToggle
                  ? id => onReactionToggle(message.id, id)
                  : undefined}
              />
            )
          : null}
      </MessageFrame>
    );
  };
});
export type MessageEmits = import("../../public-component").EventsFromProps<MessageInteractionHandlers<MouseEvent>> & { "button-click": Parameters<NonNullable<MessageProps["onButtonClick"]>>; "select-change": Parameters<NonNullable<MessageProps["onSelectChange"]>>; "premium-click": Parameters<NonNullable<MessageProps["onPremiumClick"]>>; "reaction-toggle": Parameters<NonNullable<MessageProps["onReactionToggle"]>>; "ephemeral-dismiss": Parameters<NonNullable<MessageProps["onEphemeralDismiss"]>>; "thread-open": Parameters<NonNullable<MessageProps["onThreadOpen"]>> };
