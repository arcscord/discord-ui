# Changelog

## 0.3.0

### Added

- Add `ChannelList`, a category-grouped channel sidebar built from serializable
  `ChannelCategoryView` data, with active channel, muted rows and badges. Rows
  become buttons only when `onChannelClick` is provided.
- Customize channel icons through `DiscordUI` `icons` (Vue components), with partial
  overrides for channel types, rules and locked markers, also used by
  channel-select menus. Translate type names with `labels.channelTypes` and
  `labels.channel`.
- Group consecutive messages from the same author in `MessageList`, within a
  7-minute window configurable with `groupWindowMinutes` (`0` disables it).
  Grouped messages show their time in the avatar gutter on hover or focus; groups
  break on author, day, replies, ephemeral messages and invalid timestamps.
  `Message` accepts `grouped` for composed lists.

### Changed

- Show the edited marker at the end of message content, after text, Markdown and
  Components V2 bodies, instead of in the header. `MessageHeader` keeps its
  `edited` prop for standalone use.
- Correct group direct message and forum channel icons.

### Migration from 0.2.x

- Require Core `^0.4.0`. `ChannelType` now accepts any number or string, so
  exhaustive checks over the former numeric union need a fallback branch.
- `MessageList` groups messages by default; pass `:group-window-minutes="0"` to keep
  the previous layout.

## 0.2.1

### Fixed

- Render inline Markdown, emoji, spoilers and timestamps in embed titles and
  field names, with plain-text accessible embed names.
- Tint role mention backgrounds and hover states using the supplied role color.
- Require Core `^0.3.1` and include its corrected embed field-name styles.

## 0.2.0

### Added

- Add native video, audio, voice-note and sticker rendering with accessible
  controls, spoilers and remote-media policy support.
- Add mentioned-message highlighting and author server tags.
- Add user, mention and message context-menu events across messages, replies,
  lists, channels and threads, with keyboard access and reactive handler updates.

### Migration from 0.1.x

- Require Core `^0.3.0`. Custom media and attachment renderers must handle the
  expanded image/video and file/audio unions described in the Core changelog.

## 0.1.0 — initial Vue adapter

- Add native Vue rendering for every public React component, shared models and CSS.
- Add typed props, slots, events, v-model selections/composer and controlled threads.
- Support deterministic SSR/hydration, themes, Markdown, optional highlighting,
  media policies, emoji fallbacks, reactions, menus, commands and channel navigation.
- Allow specific remote media sources and preserve the channel reading position
  during updates with the same messages.
- Add Vue documentation/demos, isolated minimum/current Vue consumer checks and
  independent `vue-vX.Y.Z` release staging.
