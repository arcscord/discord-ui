import type { ModalView } from "../src";
import { ComponentType } from "discord-api-types/v10";
import { describe, expect, it } from "vitest";
import { collectModalValues, invalidModalFields } from "../src";
import { fromDiscordModal } from "../src/discord-api";

const modal = fromDiscordModal({
  custom_id: "confess",
  title: "Se confier",
  components: [
    {
      type: ComponentType.Label,
      label: "Ton message",
      component: { type: ComponentType.TextInput, custom_id: "content", style: 2 },
    },
    {
      type: ComponentType.Label,
      label: "Ce que tu attends",
      component: {
        type: ComponentType.RadioGroup,
        custom_id: "replies",
        options: [
          { label: "Un avis", value: "open", default: true },
          { label: "Rien", value: "closed" },
        ],
      },
    },
    {
      type: ComponentType.Label,
      label: "Sensible",
      description: "Replie ton texte",
      component: { type: ComponentType.Checkbox, custom_id: "sensitive" },
    },
    {
      type: ComponentType.Label,
      label: "Sujet",
      component: {
        type: ComponentType.StringSelect,
        custom_id: "topic",
        options: [
          { label: "A", value: "a", default: true },
        ],
      },
    },
  ],
});

describe("modals", () => {
  it("collects native fields and select defaults", () => {
    const data = new FormData();
    data.append("content", "salut");
    data.append("replies", "closed");
    expect(collectModalValues(modal, data)).toEqual({
      content: ["salut"],
      replies: ["closed"],
      sensitive: [],
      topic: ["a"],
    });
  });
});

const limits: ModalView = {
  id: "limits",
  title: "Limits",
  components: [
    {
      id: "a",
      kind: "label",
      label: "A",
      component: {
        id: "constructor",
        kind: "string-select",
        required: true,
        options: [
          { value: "a", label: "A" },
        ],
      },
    },
    {
      id: "b",
      kind: "label",
      label: "B",
      component: {
        id: "__proto__",
        kind: "checkbox-group",
        maxValues: 1,
        options: [
          { value: "a", label: "A" },
        ],
      },
    },
    {
      id: "c",
      kind: "label",
      label: "C",
      component: {
        id: "gone",
        kind: "user-select",
        entities: [],
        defaultValues: [
          { id: "missing", type: "user" },
        ],
        required: true,
      },
    },
    {
      id: "d",
      kind: "label",
      label: "D",
      component: {
        id: "off",
        kind: "string-select",
        disabled: true,
        required: true,
        options: [
          { value: "a", label: "A", default: true },
        ],
      },
    },
  ],
};

describe("modal validation", () => {
  it("handles prototype-named IDs, hidden defaults and disabled fields", () => {
    const data = new FormData();
    data.append("__proto__", "a");
    data.append("__proto__", "b");
    const values = collectModalValues(limits, data);
    expect(Object.entries(values)).toEqual([
      ["constructor", []],
      [
        "__proto__",
        ["a", "b"],
      ],
      ["gone", []],
      ["off", []],
    ]);
    expect([
      ...invalidModalFields(limits, values),
    ]).toEqual([
      ["constructor", "required"],
      ["__proto__", "count"],
      ["gone", "required"],
    ]);
  });
});

describe("modal conversion", () => {
  it("keeps deprecated action rows and file upload limits", () => {
    const view = fromDiscordModal({
      custom_id: "m",
      title: "M",
      components: [
        {
          type: ComponentType.ActionRow,
          components: [
            {
              type: ComponentType.TextInput,
              custom_id: "old",
              label: "Old",
              style: 1,
            },
          ],
        },
        {
          type: ComponentType.Label,
          label: "File",
          component: {
            type: ComponentType.FileUpload,
            custom_id: "file",
            min_values: 2,
            max_values: 3,
            file_types: ["image", ".pdf"],
          },
        },
        {
          type: ComponentType.Label,
          label: "Boxes",
          component: {
            type: ComponentType.CheckboxGroup,
            custom_id: "boxes",
            max_values: 1,
            options: [
              { label: "A", value: "a" },
            ],
          },
        },
        {
          type: ComponentType.Label,
          label: "Who",
          component: { type: ComponentType.UserSelect, custom_id: "who" },
        },
      ],
    });
    expect(view.components.map(item => item.kind === "label" && item.component)).toMatchObject([
      { id: "old", kind: "text-input" },
      {
        id: "file",
        minValues: 2,
        maxValues: 3,
        accept: ["image/*", ".pdf"],
      },
      { id: "boxes", kind: "checkbox-group", maxValues: 1 },
      { id: "who", kind: "user-select" },
    ]);
  });
});
