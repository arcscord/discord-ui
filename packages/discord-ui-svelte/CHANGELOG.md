# Changelog

## 0.2.0

### Added

- Add `ChannelList`, a category-grouped channel sidebar built from serializable
  `ChannelCategoryView` data, with active channel, muted rows and badges. Rows
  become buttons only when `onChannelClick` is provided.
- Customize channel icons through `DiscordUI` `icons` (Svelte snippets), with partial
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

### Migration from 0.1.x

- Require Core `^0.4.0`. `ChannelType` now accepts any number or string, so
  exhaustive checks over the former numeric union need a fallback branch.
- `MessageList` groups messages by default; pass `groupWindowMinutes={0}` to keep
  the previous layout.

## 0.1.1

### Fixed

- Render inline Markdown, emoji, spoilers and timestamps in embed titles and
  field names, with plain-text accessible embed names.
- Tint role mention backgrounds and hover states using the supplied role color.
- Require Core `^0.3.1` and include its corrected embed field-name styles.

## 0.1.0 — initial Svelte adapter

It requires Core `^0.3.0`.

- Add native Svelte 5 components for Discord message interfaces, channels and threads.
- Share display models, theme presets and scoped CSS with the core package.
- Add typed callbacks, snippet composition, optional syntax highlighting and SSR examples.
- Render video, audio, voice notes and stickers with remote-media filtering and spoilers.
- Add mentioned-message highlighting, author server tags and user/mention/message
  context-menu callbacks with keyboard support.
- Verify packed consumers with minimum/current Svelte versions and SvelteKit SSR
  and Chromium hydration using synthetic data.
