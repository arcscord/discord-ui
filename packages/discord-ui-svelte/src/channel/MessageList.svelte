<script module lang="ts">
  import type { ComponentHandlers, MessageView, ReactionToggleHandler, SelectValuesByMessage } from "@arcscord/discord-ui-core";
  import type { MessageInteractionHandlers } from "../interactions.js";

  export type MessageListProps = ComponentHandlers & MessageInteractionHandlers & {
    selectValuesByMessage?: SelectValuesByMessage | undefined;
    onReactionToggle?: ReactionToggleHandler | undefined;
    onEphemeralDismiss?: ((messageId: string) => void) | undefined;
    messages: readonly MessageView[];
    showDateSeparators?: boolean | undefined;
    /** Groups consecutive messages from one author within this many minutes; `0` disables grouping. */
    groupWindowMinutes?: number | undefined;
    showThreadPreviews?: boolean | undefined;
    onThreadOpen?: ((id: string) => void) | undefined;
    activeThreadId?: string | undefined;
    availableThreadIds?: readonly string[] | undefined;
  };
</script>

<script lang="ts">
  import { groupMessages, messageDayKey, parseTimestamp } from "@arcscord/discord-ui-core";
  import { getDisplayOptions } from "../display-context.js";
  import Message from "../message/Message.svelte";

  const { onUserClick, onUserContextMenu, onMentionClick, onMentionContextMenu, onMessageContextMenu, selectValuesByMessage, onEphemeralDismiss, onButtonClick, onSelectChange, onPremiumClick, messages, onReactionToggle, showDateSeparators = true, groupWindowMinutes, showThreadPreviews = true, onThreadOpen, activeThreadId, availableThreadIds }: MessageListProps = $props();
  const display = getDisplayOptions();
  const labels = $derived(display().labels);
  const dates = $derived.by(() => {
    if (!showDateSeparators)
      return [];
    const labelFormat = new Intl.DateTimeFormat(display().locale, { dateStyle: "long", timeZone: display().timeZone });
    let previous: string | undefined;
    return messages.map(({ timestamp }) => {
      const date = parseTimestamp(timestamp);
      const key = date
        ? messageDayKey(date, display().timeZone)
        : undefined;
      const separator = date && key !== previous
        ? {
          key,
          label: labelFormat.format(date),
        }
        : undefined;
      previous = key;
      return separator;
    });
  });
  const grouped = $derived(groupMessages(messages, { windowMinutes: groupWindowMinutes, timeZone: display().timeZone }));
</script>

{#if messages.length}
  <ol class="dui-message-list" aria-label={labels.messages}>
    {#each messages as message, index (message.id)}
      {@const date = dates[index]}
      <li class="dui-message-list-item" data-grouped={grouped[index] || undefined}>
        {#if date}<div class="dui-date-separator"><time datetime={date.key}>{date.label}</time></div>{/if}
        <Message {onUserClick} {onUserContextMenu} {onMentionClick} {onMentionContextMenu} {onMessageContextMenu} {onEphemeralDismiss} {onButtonClick} {onSelectChange} {onPremiumClick} {message} grouped={grouped[index]}
                 selectValues={selectValuesByMessage && Object.hasOwn(selectValuesByMessage, message.id)
                   ? selectValuesByMessage[message.id]
                   : undefined}
                 {onReactionToggle} showThreadPreview={showThreadPreviews}
                 onThreadOpen={message.thread && (!availableThreadIds || availableThreadIds.includes(message.thread.id))
                   ? onThreadOpen
                   : undefined}
                 {activeThreadId} />
      </li>
    {/each}
  </ol>
{:else}
  <p class="dui-channel-empty">{labels.emptyChannel}</p>
{/if}
