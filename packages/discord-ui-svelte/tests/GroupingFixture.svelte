<script lang="ts">
  import { groupedMessages } from "../../../fixtures/grouping.js";
  import { ChannelView, DiscordUI, Message, MessageList } from "../src/index.js";

  const { groupWindowMinutes, mode = "list" }: { groupWindowMinutes?: number; mode?: "list" | "channel" | "reply" } = $props();
</script>

<DiscordUI locale="en-US" timeZone="UTC">
  {#if mode === "channel"}
    <ChannelView channel={{ id: "c", name: "c", messages: groupedMessages }} composer={false} {groupWindowMinutes} />
  {:else if mode === "reply"}
    <Message message={groupedMessages[5]!} grouped />
  {:else}
    <MessageList messages={groupedMessages} {groupWindowMinutes} />
  {/if}
</DiscordUI>
