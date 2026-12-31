<script module lang="ts">
  import type { AutoModAlertView } from "@arcscord/discord-ui-core";
  import type { UserInteractionHandlers } from "../interactions.js";

  export type AutoModAlertProps = UserInteractionHandlers & {
    alert: AutoModAlertView;
    onActionClick?: ((alertId: string, actionId: string) => void) | undefined;
  };
</script>

<script lang="ts">
  import { splitAutoModMatch } from "@arcscord/discord-ui-core";
  import Author from "../author/Author.svelte";
  import Avatar from "../author/Avatar.svelte";
  import Markdown from "../content/Markdown.svelte";
  import MessageFrame from "./MessageFrame.svelte";
  import MessageTimestamp from "./MessageTimestamp.svelte";

  const { alert, onActionClick, onUserClick, onUserContextMenu }: AutoModAlertProps = $props();
  const parts = $derived(splitAutoModMatch(alert.content, alert.matched));
</script>

<MessageFrame>
  {#snippet avatar()}<Avatar tabIndex={-1} {onUserClick} {onUserContextMenu} author={alert.author} />{/snippet}
  {#snippet header()}
    <header class="dui-message-header dui-automod-header">
      <Author {onUserClick} {onUserContextMenu} author={alert.author} />
      {#if alert.badge}<span class="dui-bot-badge">✓ {alert.badge}</span>{/if}
      <span class="dui-automod-summary"><Markdown inline content={alert.summary} referenceTime={alert.timestamp} /></span>
      <MessageTimestamp timestamp={alert.timestamp} />
    </header>
  {/snippet}
  <div class="dui-automod-card">
    <div class="dui-automod-flagged">
      <Avatar {onUserClick} {onUserContextMenu} author={alert.member} />
      <div class="dui-automod-message">
        <Author {onUserClick} {onUserContextMenu} author={alert.member} />
        <div class="dui-automod-text">{#each parts as part, index (index)}{#if part.matched}<mark class="dui-automod-match">{part.text}</mark>{:else}{part.text}{/if}{/each}</div>
        {#if alert.details?.length}
          <ul class="dui-automod-details">
            {#each alert.details as detail, index (index)}<li>{detail}</li>{/each}
          </ul>
        {/if}
      </div>
    </div>
    {#if alert.actions?.length}
      <div class="dui-automod-actions">
        {#each alert.actions as action (action.id)}
          <button type="button" class="dui-automod-action" onclick={() => onActionClick?.(alert.id, action.id)}>{action.label}</button>
        {/each}
      </div>
    {/if}
  </div>
</MessageFrame>
