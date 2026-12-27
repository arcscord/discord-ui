import type { ChannelCategoryView, ChannelSelectMenuView, ChannelViewModel, MessageEntities, MessageView, ModalView, SelectValues, ThemeName, ThreadMessageView, UILabels } from "@arcscord/discord-ui-core";
import { defineTheme } from "@arcscord/discord-ui-core";

export const referenceTime = "2026-11-01T10:25:00Z";
export const timeZone = "UTC";

export const channelListCategories: readonly ChannelCategoryView[] = [
  {
    id: "uncategorized",
    channels: [
      {
        id: "general",
        name: "general",
        channelType: 0,
        badge: "2",
      },
      { id: "direct", name: "direct", channelType: 1 },
      { id: "group", name: "group", channelType: 3 },
      { id: "category", name: "category", channelType: 4 },
    ],
  },
  {
    id: "server",
    name: "Server channels with a long category name that truncates in narrow layouts",
    channels: [
      {
        id: "voice",
        name: "voice",
        channelType: 2,
        muted: true,
      },
      { id: "announcements", name: "announcements", channelType: 5 },
      { id: "announcement-thread", name: "announcement-thread", channelType: 10 },
      { id: "public-thread", name: "public-thread", channelType: 11 },
      { id: "private-thread", name: "private-thread", channelType: 12 },
      { id: "stage", name: "stage", channelType: 13 },
      { id: "directory", name: "directory", channelType: 14 },
      { id: "forum", name: "forum", channelType: 15 },
      { id: "media", name: "media", channelType: 16 },
      { id: "rules", name: "rules", rules: true },
      { id: "locked", name: "locked", locked: true },
      { id: "numeric", name: "numeric", channelType: 42 },
      {
        id: "support",
        name: "support",
        channelType: "support",
        locked: true,
      },
      { id: "unknown", name: "unknown", channelType: "unknown" },
    ],
  },
];

export const channelListMenu: ChannelSelectMenuView = {
  id: "icon-channels",
  kind: "channel-select",
  placeholder: "Choose an icon channel",
  entities: [
    {
      id: "support",
      name: "support",
      entityType: "channel",
      channelType: "support",
      locked: true,
    },
  ],
  defaultValues: [
    { id: "support", type: "channel" },
  ],
};

/** Identical path data, rendered through each adapter's native component/snippet. */
export const comparisonChannelIconPaths = {
  support: "M4 5h16v10H9l-5 4V5Z",
  stage: "M9 3h6v10H9V3Zm-3 7v3a6 6 0 0 0 12 0v-3M12 19v3M8 22h8",
  numeric: "M4 4h16v16H4V4Zm4 4h8v8H8V8Z",
  rules: "M4 3h16v18H4V3Zm4 6 3 3 5-6M8 17h8",
  locked: "M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5V11Z",
};
const author = { id: "guide", displayName: "Field Guide", avatarUrl: "/generated/avatars/ines.svg" };

export const classicMessage: MessageView = {
  id: "classic",
  author,
  timestamp: "2026-11-01T10:24:00Z",
  edited: true,
  body: { kind: "markdown", content: "**Trail notes**\n\nBring a map, keep the group together and reveal ||the meeting point||." },
  reactions: [
    {
      id: "wave",
      emoji: { name: "👋" },
      count: 1,
      me: false,
    },
  ],
};

export const classicExtras: MessageView[] = [
  {
    id: "classic-bot",
    author: {
      id: "bot",
      displayName: "Route Bot",
      bot: true,
      verified: true,
      tag: { text: "DEMO", badgeUrl: "/examples/tag-badge.png" },
    },
    timestamp: "2026-11-01T10:24:00Z",
    reply: { messageId: "missing", unavailable: true },
    body: { kind: "text", content: "The original message is unavailable." },
  },
  {
    id: "classic-private",
    author: { id: "guide", displayName: "Field Guide" },
    timestamp: "2026-11-01T10:24:00Z",
    ephemeral: true,
    body: { kind: "text", content: "Only you can see this message." },
  },
];

export const interactionMessage: MessageView = {
  id: "poll",
  author,
  timestamp: "2026-11-01T10:24:00Z",
  body: {
    kind: "components-v2",
    components: [
      {
        id: "card",
        kind: "container",
        accentColor: "#5865f2",
        components: [
          { id: "summary", kind: "text-display", content: "**Plan the next walk**\nChoose up to two topics, then send a wave." },
          {
            id: "section",
            kind: "section",
            components: [
              { id: "section-text", kind: "text-display", content: "Explore the route" },
            ],
            accessory: { id: "section-button", kind: "button", label: "Details" },
          },
          {
            id: "separator",
            kind: "separator",
            divider: true,
            spacing: "small",
          },
          {
            id: "topics-row",
            kind: "action-row",
            select: {
              id: "topics",
              kind: "string-select",
              placeholder: "Choose topics",
              minValues: 0,
              maxValues: 2,
              options: [
                { value: "maps", label: "Maps" },
                { value: "gear", label: "Gear" },
              ],
            },
          },
          {
            id: "wave-row",
            kind: "action-row",
            buttons: [
              { id: "wave", kind: "button", label: "Wave" },
              {
                id: "disabled",
                kind: "button",
                label: "Unavailable",
                disabled: true,
              },
            ],
          },
        ],
      },
    ],
  },
};

export const initialChannel: ChannelViewModel = {
  id: "trail",
  name: "trail",
  topic: "Local comparison conversation",
  messages: [
    {
      id: "starter",
      author,
      timestamp: "2026-11-01T10:24:00Z",
      body: { kind: "text", content: "Open the thread or send a message." },
      thread: { id: "discussion", name: "Route planning", messageCount: 0 },
    },
  ],
  threads: [
    {
      id: "discussion",
      name: "Route planning",
      parentMessageId: "starter",
      messages: [],
    },
  ],
};

const base = { author, timestamp: "2026-11-01T10:24:00Z" };
const user = { id: "user-1", displayName: "Ari", entityType: "user" as const };
const role = { id: "role-1", name: "Guides", entityType: "role" as const };
const channel = {
  id: "channel-1",
  name: "routes",
  channelType: 0 as const,
  entityType: "channel" as const,
};
export const scenarioMessages: Record<string, MessageView> = {
  "menus-collapsibles": {
    ...base,
    id: "menus-collapsibles",
    body: {
      kind: "components-v2",
      components: [
        {
          id: "menu-row",
          kind: "action-row",
          buttons: [
            { id: "join", kind: "button", label: "Join route" },
            {
              id: "route-menu",
              kind: "overflow-menu",
              groups: [
                {
                  id: "manage",
                  label: "Manage route",
                  items: [
                    { id: "edit", label: "Edit", description: "Change stops and timing" },
                    { id: "archive", label: "Archive", disabled: true },
                    {
                      id: "docs",
                      label: "Open docs",
                      style: "link",
                      url: "https://example.com/docs",
                    },
                  ],
                },
                {
                  id: "danger",
                  items: [
                    { id: "delete", label: "Delete", style: "danger" },
                  ],
                },
              ],
            },
          ],
        },
        ...(["large-responsive", "medium", "small"] as const).map(size => ({
          id: `section-${size}`,
          kind: "section" as const,
          components: [
            { id: `text-${size}`, kind: "text-display" as const, content: `Thumbnail ${size}` },
          ],
          accessory: {
            id: `thumbnail-${size}`,
            kind: "thumbnail" as const,
            size,
            media: { id: `image-${size}`, url: "/generated/avatars/ines.svg", alt: `Preview ${size}` },
          },
        })),
        {
          id: "details",
          kind: "collapsible",
          items: [
            {
              id: "gear",
              label: "What to bring",
              description: "Three essentials for the trail",
              expanded: true,
              components: [
                { id: "gear-text", kind: "text-display", content: "Boots, water and a warm layer." },
              ],
            },
            {
              id: "meeting",
              label: "Meeting point",
              components: [
                { id: "meeting-text", kind: "text-display", content: "Meet at the **north gate**." },
              ],
            },
          ],
        },
      ],
    },
  },
  "markdown": {
    ...base,
    id: "markdown",
    body: { kind: "markdown", content: "**Bold and *nested italic***\n\n> A quoted trail\n\n- First stop\n- Second stop\n\n`inline code` and [map](https://example.com/map)\n\n<t:1793528640:F> <@123456789012345678>\n\n```js\nconst route = 12;\n```" },
  },
  "embeds": {
    ...base,
    id: "embeds",
    body: { kind: "text", content: "Route details" },
    embeds: [
      {
        id: "route",
        title: "A long route through the hills",
        description: "Follow the winding path and bring enough water for the entire group.",
        thumbnail: { id: "thumb", url: "/generated/avatars/ines.svg", alt: "Route thumbnail" },
        fields: [
          {
            id: "distance",
            name: "Distance",
            value: "12 kilometers",
            inline: true,
          },
          {
            id: "terrain",
            name: "Terrain",
            value: "A long description that wraps naturally across narrower previews.",
            inline: true,
          },
        ],
        footer: { text: "Field guide" },
      },
    ],
  },
  "media": {
    ...base,
    id: "media",
    mentioned: true,
    body: { kind: "text", content: "Media and files" },
    media: [
      {
        id: "local",
        url: "/generated/avatars/ines.svg",
        alt: "Local image",
        width: 120,
        height: 120,
      },
      { id: "blocked", url: "https://example.com/blocked.png", alt: "Remote image" },
      { id: "allowed", url: "/generated/avatars/ines.svg", alt: "Allowlisted image" },
      { id: "failed", url: "/generated/avatars/invalid.png", alt: "Missing image" },
      {
        id: "video",
        kind: "video",
        url: "/examples/trail.webm",
        posterUrl: "/examples/trail-poster.png",
        alt: "Trail preview",
        width: 240,
        height: 135,
      },
      {
        id: "blocked-video",
        kind: "video",
        url: "https://example.com/blocked.webm",
        alt: "Remote video",
      },
      {
        id: "hidden-video",
        kind: "video",
        url: "/examples/trail.webm",
        posterUrl: "/examples/trail-poster.png",
        alt: "Hidden trail preview",
        spoiler: true,
        width: 240,
        height: 135,
      },
    ],
    attachments: [
      {
        id: "file",
        kind: "file",
        name: "route.txt",
        url: "https://example.com/route.txt",
        size: "2 KB",
      },
      {
        id: "audio",
        kind: "audio",
        url: "/examples/trail.wav",
        name: "trail.wav",
        size: "47 KB",
        durationSeconds: 3,
      },
      {
        id: "voice",
        kind: "audio",
        url: "/examples/trail.wav",
        name: "Trail voice note",
        voice: true,
        durationSeconds: 3,
        waveform: Array.from({ length: 256 }, (_, index) => [0.2, 0.5, 0.8, 0.4, 0.9, 0.3, 0.6, 0.2][index % 8]!),
      },
      {
        id: "blocked-audio",
        kind: "audio",
        url: "https://example.com/blocked.wav",
        name: "Remote audio",
      },
    ],
    stickers: [
      {
        id: "apng",
        name: "APNG marker",
        format: "apng",
        url: "/examples/trail-sticker.apng",
      },
      {
        id: "marker",
        name: "Arcscord sticker",
        format: "png",
        url: "/examples/arcscord-sticker.png",
      },
      {
        id: "gif",
        name: "GIF marker",
        format: "gif",
        url: "/examples/trail-sticker.gif",
      },
      {
        id: "lottie",
        name: "Lottie marker",
        format: "lottie",
        url: "https://example.com/sticker.json",
      },
    ],
  },
  "spoilers": {
    ...base,
    id: "spoilers",
    body: { kind: "markdown", content: "Reveal ||the meeting point|| and ||the hidden route||." },
  },
  "buttons": {
    ...base,
    id: "buttons",
    body: {
      kind: "components-v2",
      components: [
        {
          id: "buttons-row",
          kind: "action-row",
          buttons: [
            { id: "action", kind: "button", label: "Take action" },
            {
              id: "disabled",
              kind: "button",
              label: "Unavailable",
              disabled: true,
            },
            {
              id: "link",
              kind: "link-button",
              label: "Open map",
              url: "https://example.com/map",
            },
            {
              id: "premium",
              kind: "premium-button",
              label: "Upgrade",
              skuId: "sku-1",
            },
          ],
        },
      ],
    },
  },
  "selects": {
    ...base,
    id: "selects",
    body: {
      kind: "components-v2",
      components: [
        {
          id: "string-row",
          kind: "action-row",
          select: {
            id: "string",
            kind: "string-select",
            placeholder: "Choose trail",
            minValues: 0,
            maxValues: 2,
            options: [
              { value: "maps", label: "Maps" },
              { value: "gear", label: "Gear" },
              { value: "water", label: "Water" },
            ],
          },
        },
        {
          id: "user-row",
          kind: "action-row",
          select: {
            id: "user",
            kind: "user-select",
            placeholder: "Choose user",
            minValues: 1,
            entities: [user],
          },
        },
        {
          id: "role-row",
          kind: "action-row",
          select: {
            id: "role",
            kind: "role-select",
            placeholder: "Choose role",
            entities: [role],
          },
        },
        {
          id: "mention-row",
          kind: "action-row",
          select: {
            id: "mention",
            kind: "mentionable-select",
            placeholder: "Choose mention",
            entities: [user, role],
          },
        },
        {
          id: "channel-row",
          kind: "action-row",
          select: {
            id: "channel",
            kind: "channel-select",
            placeholder: "Choose channel",
            entities: [channel],
          },
        },
      ],
    },
  },
  "selection-ownership": {
    ...base,
    id: "selection-ownership",
    body: {
      kind: "components-v2",
      components: [
        {
          id: "ownership-row",
          kind: "action-row",
          select: {
            id: "ownership",
            kind: "string-select",
            placeholder: "Choose ownership",
            minValues: 0,
            maxValues: 2,
            options: [
              { value: "maps", label: "Maps", default: true },
              { value: "gear", label: "Gear" },
            ],
          },
        },
      ],
    },
  },
  "reactions": {
    ...base,
    id: "reactions",
    body: { kind: "text", content: "React to the route" },
    reactions: [
      {
        id: "wave",
        emoji: { name: "👋" },
        count: 1,
        me: false,
      },
    ],
  },
};
export function scenarioMessage(id: string, state: LocalState, origin: string): MessageView {
  const message = scenarioMessages[id];
  if (id === "media" && message.body.kind !== "components-v2") {
    return {
      ...message,
      body: message.body,
      media: message.media?.map(item => item.id === "allowed"
        ? { ...item, url: `${origin}/generated/avatars/ines.svg` }
        : item) ?? [],
    };
  }
  if (id === "selection-ownership" && state.ownershipMode === 3 && message.body.kind === "components-v2") {
    return {
      id: "selection-ownership-alternate",
      author: message.author,
      timestamp: message.timestamp,
      body: {
        ...message.body,
        components: message.body.components.map(component => component.kind === "action-row" && component.select
          ? {
              ...component,
              select: { ...component.select, id: "ownership-alternate" },
            }
          : component),
      },
    };
  }
  if (id !== "selects" || !state.selectsDisabled || message.body.kind !== "components-v2")
    return message;
  return {
    id: message.id,
    author: message.author,
    timestamp: message.timestamp,
    body: {
      ...message.body,
      components: message.body.components.map(component => component.kind === "action-row" && component.select
        ? {
            ...component,
            select: { ...component.select, disabled: true },
          }
        : component),
    },
  };
}
export const commands = [
  {
    name: "route",
    description: "Plan a route",
    arguments: [
      { name: "destination", description: "Destination", required: true },
      {
        name: "pace",
        description: "Walking pace",
        choices: [
          { name: "Easy", value: "easy" },
          { name: "Fast", value: "fast" },
        ],
      },
    ],
  },
];

export const standaloneUtilityMessage: MessageView = {
  id: "utility-standalone",
  author: { id: "standalone-author", displayName: "Standalone Guide" },
  timestamp: referenceTime,
  body: { kind: "text", content: "Standalone keyboard context target" },
};

export function utilityMessages(updated = false): MessageView[] {
  const utilityAuthor = {
    id: updated ? "guide-updated" : "guide",
    displayName: updated ? "Updated Guide" : "Field Guide",
  };
  const content = "<@123456789012345678> <@&234567890123456789> <#345678901234567890> </route:456789012345678901>";
  return [
    {
      id: "utility-classic",
      author: utilityAuthor,
      timestamp: referenceTime,
      reply: { messageId: "original", author: utilityAuthor, content: "Earlier route" },
      body: { kind: "markdown", content: `${content} [Route guide](https://example.com/route)` },
      components: [
        {
          id: "utility-row",
          kind: "action-row",
          select: {
            id: "utility-select",
            kind: "string-select",
            placeholder: "Choose a route",
            options: [
              { value: "ridge", label: "Ridge" },
            ],
          },
        },
      ],
      thread: {
        id: "utility-thread",
        name: "Utility route",
        messageCount: 1,
        lastMessage: {
          author: { id: "thread-author", displayName: "Thread Guide" },
          content: "Thread route",
          timestamp: referenceTime,
        },
      },
      embeds: [
        { id: "utility-embed", description: content },
      ],
    },
    {
      id: "utility-v2",
      author: utilityAuthor,
      timestamp: referenceTime,
      body: {
        kind: "components-v2",
        components: [
          { id: "utility-text", kind: "text-display", content },
        ],
      },
    },
  ];
}

/** A fresh object on every call: a host re-render must not reset what was typed. */
export function comparisonModal(step: number): ModalView {
  if (step === 2) {
    return {
      id: "follow-up",
      title: "Follow-up",
      components: [
        {
          id: "topic",
          kind: "label",
          label: "Topic",
          component: {
            id: "constructor",
            kind: "string-select",
            required: true,
            placeholder: "Choose topic",
            options: [
              { value: "maps", label: "Maps" },
            ],
          },
        },
      ],
    };
  }
  return {
    id: "report",
    title: step ? "Trail report (updated)" : "Trail report",
    components: [
      { id: "intro", kind: "text-display", content: "Tell us about the **trail**." },
      {
        id: "notes",
        kind: "label",
        label: "Notes",
        component: {
          id: "notes",
          kind: "text-input",
          style: "paragraph",
          required: true,
        },
      },
      {
        id: "point",
        kind: "label",
        label: "Meeting point",
        description: "Where you started.",
        component: { id: "point", kind: "text-input", value: "North gate" },
      },
      {
        id: "replies",
        kind: "label",
        label: "Replies",
        component: {
          id: "replies",
          kind: "radio-group",
          required: true,
          options: [
            { value: "open", label: "Advice" },
            { value: "closed", label: "No reply" },
          ],
        },
      },
      {
        id: "gear",
        kind: "label",
        label: "Gear",
        component: {
          id: "gear",
          kind: "checkbox-group",
          required: true,
          maxValues: 1,
          options: [
            { value: "boots", label: "Boots" },
            { value: "lamp", label: "Lamp" },
          ],
        },
      },
      {
        id: "notify",
        kind: "label",
        label: "Notify me",
        component: { id: "notify", kind: "checkbox" },
      },
      {
        id: "proof",
        kind: "label",
        label: "Photo",
        component: {
          id: "proof",
          kind: "file-upload",
          accept: ["image/*"],
        },
      },
      {
        id: "topic",
        kind: "label",
        label: "Topic",
        component: {
          id: "constructor",
          kind: "string-select",
          required: true,
          placeholder: "Choose topic",
          options: [
            { value: "maps", label: "Maps" },
            { value: "gear", label: "Gear advice" },
          ],
        },
      },
      {
        id: "pace",
        kind: "label",
        label: "Pace",
        component: {
          id: "toString",
          kind: "string-select",
          required: false,
          placeholder: "Choose pace",
          options: [
            { value: "easy", label: "Easy" },
          ],
        },
      },
      {
        id: "locked",
        kind: "label",
        label: "Locked",
        component: {
          id: "locked",
          kind: "text-input",
          value: "fixed",
          disabled: true,
        },
      },
    ],
  };
}

export const scenarios = [
  {
    id: "channel-list",
    title: "Channel list and icons",
    description: "All channel types, custom native icons and controlled sidebar navigation.",
    checkpoints: ["Inspect built-in channel icons, category headings and the current row.", "Select channels with the keyboard, then toggle navigation off and on.", "Toggle custom icons to compare overrides in the list, header and selector."],
  },
  {
    id: "utility-interactions",
    title: "Utility callbacks",
    description: "Author, mention and message callbacks with native context-menu decisions.",
    checkpoints: ["Activate author and mention targets, then inspect callback payloads.", "Toggle context-menu suppression and update author identity."],
  },
  {
    id: "classic",
    title: "Classic message",
    description: "Markdown, edited timestamp, spoiler and controlled reaction.",
    checkpoints: ["The edited marker and one unselected wave reaction are visible.", "Reveal the spoiler with Enter and hide it again.", "Toggle the reaction to count 2 and pressed, then back to count 1."],
  },
  {
    id: "interactions",
    title: "Components V2",
    description: "Controlled multi-selection, button callbacks and a disabled action.",
    checkpoints: ["The selection is explicitly empty and Unavailable is disabled.", "Choose Maps with the keyboard. The callback identifies poll and topics.", "Wave emits one button-click identifying poll and wave and increments waves."],
  },
  {
    id: "channel",
    title: "Channel and thread",
    description: "Composer, controlled thread navigation and local replies.",
    checkpoints: ["The channel has one starter message and its thread is closed.", "Send a message with Enter. One send event and one message are added.", "Open Route planning, send a reply, close with Escape and restore opener focus."],
  },
  {
    id: "markdown",
    title: "Markdown",
    description: "Whitespace, nesting, links and timestamps.",
    checkpoints: ["Inspect formatted text and links."],
  },
  {
    id: "embeds",
    title: "Embeds",
    description: "Fields, thumbnail and wrapping.",
    checkpoints: ["Inspect route fields and thumbnail."],
  },
  {
    id: "media",
    title: "Media and files",
    description: "Images, video, audio, voice notes and stickers with local and blocked sources.",
    checkpoints: ["Inspect media fallbacks and file."],
  },
  {
    id: "spoilers",
    title: "Spoilers",
    description: "Reveal and hide spoilers.",
    checkpoints: ["Reveal and hide the meeting point with keyboard or pointer."],
  },
  {
    id: "buttons",
    title: "Buttons",
    description: "Action, disabled, link and premium variants.",
    checkpoints: ["Activate Take action and Upgrade; Unavailable stays disabled."],
  },
  {
    id: "selects",
    title: "Select menus",
    description: "Five menu kinds with resolved entities.",
    checkpoints: ["Open each menu and select an option."],
  },
  {
    id: "menus-collapsibles",
    title: "Menus and collapsibles",
    description: "Overflow menu, collapsible sections and thumbnail sizes.",
    checkpoints: ["Open the menu, move with arrows and choose Edit.", "Toggle both sections."],
  },
  {
    id: "modals",
    title: "Modals",
    description: "Form fields, validation and host re-renders.",
    checkpoints: ["Submit with empty required fields, then complete and submit.", "Update and replace the modal."],
  },
  {
    id: "selection-ownership",
    title: "Selection ownership",
    description: "Default, controlled empty and external updates.",
    checkpoints: ["Change ownership through host controls."],
  },
  {
    id: "reactions",
    title: "Reactions",
    description: "Controlled reaction count and pressed state.",
    checkpoints: ["Toggle the wave reaction."],
  },
  {
    id: "threads-commands",
    title: "Threads and commands",
    description: "Thread navigation and slash command arguments.",
    checkpoints: ["Open the thread and submit a route command."],
  },
] as const;

export type ScenarioId = typeof scenarios[number]["id"];
export const frameworks = ["react", "vue", "svelte"] as const;
export type Framework = typeof frameworks[number];
export type ComparisonConfig = { scenario: ScenarioId; theme: ThemeName; locale: "en-US" | "fr-FR"; allowRemoteMedia: boolean; customTheme?: boolean };
export const defaultConfig: ComparisonConfig = {
  scenario: "classic",
  theme: "ash",
  locale: "en-US",
  allowRemoteMedia: false,
};
export type ChannelListState = { activeChannelId: string; interactive: boolean; customIcons: boolean };
export type LocalState = { waves: number; reacted: boolean; selectValues: SelectValues; channel: ChannelViewModel; activeThreadId: string | null; ownershipMode: number; selectsDisabled: boolean; dismissed: boolean; channelList?: ChannelListState };
export function createLocalState(scenario?: ScenarioId): LocalState {
  return {
    waves: 0,
    reacted: false,
    selectValues: { topics: [] },
    channel: structuredClone(initialChannel),
    activeThreadId: null,
    ownershipMode: 0,
    selectsDisabled: false,
    dismissed: false,
    ...(scenario === "channel-list"
      ? {
          channelList: { activeChannelId: "general", interactive: true, customIcons: false },
        }
      : {}),
  };
}

/** Pure local simulation used by each native host's send callback. */
export function appendMessage(channel: ChannelViewModel, content: string, threadId?: string): ChannelViewModel {
  const messages = threadId
    ? channel.threads?.find(thread => thread.id === threadId)?.messages ?? []
    : channel.messages;
  const message: ThreadMessageView = {
    id: `${threadId ?? "channel"}-${messages.length}`,
    author: { id: "you", displayName: "You" },
    timestamp: referenceTime,
    body: { kind: "text", content },
  };
  if (!threadId) {
    return {
      ...channel,
      messages: [...messages, message],
    };
  }
  return {
    ...channel,
    threads: (channel.threads ?? []).map(thread => thread.id === threadId
      ? {
          ...thread,
          messages: [...thread.messages, message],
        }
      : thread),
    messages: channel.messages.map(entry => entry.thread?.id === threadId
      ? {
          ...entry,
          thread: {
            ...entry.thread,
            messageCount: messages.length + 1,
            lastMessage: { author: message.author, content, timestamp: referenceTime },
          },
        }
      : entry),
  };
}

export function displayOptions(config: ComparisonConfig, origin: string): {
  entities: MessageEntities;
  theme: ThemeName | ReturnType<typeof defineTheme>;
  locale: ComparisonConfig["locale"];
  allowRemoteMedia: boolean;
  remoteMediaAllowlist: readonly string[];
  timeZone: string;
  referenceTime: string;
  labels: Partial<UILabels>;
} {
  const labels: Partial<UILabels> = config.locale === "fr-FR"
    ? {
        edited: "(modifié)",
        showSpoiler: "Révéler le spoiler",
        hideSpoiler: "Masquer le spoiler",
        messages: "Messages",
        openThread: "Ouvrir le fil",
        closeThread: "Fermer le fil",
        sendMessage: "Envoyer le message",
        messagePlaceholder: "Message #{channel}",
      }
    : {};
  if (config.scenario === "channel-list") {
    labels.channel = config.locale === "fr-FR"
      ? "Salon"
      : "Channel";
    labels.channelTypes = config.locale === "fr-FR"
      ? {
          support: "Support personnalisé",
          42: "Salon numérique",
          13: "Scène",
          16: "Média",
        }
      : { support: "Support channel", 42: "Custom numeric channel" };
  }
  return {
    theme: config.customTheme
      ? defineTheme({
          name: "comparison-custom",
          extends: config.theme,
          tokens: { accent: "#a45de3" },
        })
      : config.theme,
    locale: config.locale,
    timeZone,
    referenceTime,
    allowRemoteMedia: config.allowRemoteMedia,
    entities: {
      users: {
        "123456789012345678": { name: "Ari" },
      },
    },
    remoteMediaAllowlist: config.scenario === "media"
      ? [`${origin}/generated/avatars/ines.svg`]
      : [],
    labels,
  };
}

export function parseConfig(params: URLSearchParams): { config: ComparisonConfig; fallback: boolean } {
  const config = { ...defaultConfig };
  const scenario = params.get("scenario");
  const theme = params.get("theme");
  const locale = params.get("locale");
  const media = params.get("media");
  if (params.get("customTheme") === "true")
    config.customTheme = true;
  if (scenarios.some(entry => entry.id === scenario))
    config.scenario = scenario as ScenarioId;
  if (theme === "light" || theme === "ash" || theme === "dark")
    config.theme = theme;
  if (locale === "en-US" || locale === "fr-FR")
    config.locale = locale;
  if (media === "allow")
    config.allowRemoteMedia = true;
  return {
    config,
    fallback: Boolean((scenario !== null && scenario !== config.scenario) || (theme !== null && theme !== config.theme) || (locale !== null && locale !== config.locale) || (media !== null && media !== "allow" && media !== "block") || (params.has("customTheme") && params.get("customTheme") !== "true" && params.get("customTheme") !== "false")),
  };
}
