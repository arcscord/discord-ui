import type { APIComponentInLabel, APIModalInteractionResponseCallbackData } from "discord-api-types/v10";
import type { LabelView, ModalFieldView, ModalView } from "../model/modal";
import type { DiscordMessageConversionOptions } from "./components";
import { ComponentType, TextInputStyle } from "discord-api-types/v10";
import { convertSelect } from "./components";

function defined<T extends object>(value: T): { [Key in keyof T]: Exclude<T[Key], undefined> } {
  return Object.fromEntries(Object.entries(value).filter(([, entry]) => entry !== undefined)) as { [Key in keyof T]: Exclude<T[Key], undefined> };
}

function convertField(field: APIComponentInLabel, options: DiscordMessageConversionOptions): ModalFieldView | undefined {
  switch (field.type) {
    case ComponentType.TextInput:
      return {
        id: field.custom_id,
        kind: "text-input",
        style: field.style === TextInputStyle.Paragraph
          ? "paragraph"
          : "short",
        required: field.required ?? true,
        ...defined({
          placeholder: field.placeholder,
          value: field.value,
          minLength: field.min_length,
          maxLength: field.max_length,
        }),
      };
    case ComponentType.RadioGroup:
      return {
        id: field.custom_id,
        kind: "radio-group",
        options: field.options.map(option => ({ ...option })),
        required: field.required ?? true,
      };
    case ComponentType.CheckboxGroup:
      return {
        id: field.custom_id,
        kind: "checkbox-group",
        options: field.options.map(option => ({ ...option })),
        required: field.required ?? true,
        ...defined({ minValues: field.min_values, maxValues: field.max_values }),
      };
    case ComponentType.Checkbox:
      return {
        id: field.custom_id,
        kind: "checkbox",
        ...defined({ default: field.default }),
      };
    case ComponentType.FileUpload:
      return {
        id: field.custom_id,
        kind: "file-upload",
        required: field.required ?? true,
        ...defined({
          minValues: field.min_values,
          maxValues: field.max_values,
          accept: field.file_types?.map(type => type.startsWith(".")
            ? type
            : `${type}/*`),
        }),
      };
    case ComponentType.StringSelect:
    case ComponentType.UserSelect:
    case ComponentType.RoleSelect:
    case ComponentType.MentionableSelect:
    case ComponentType.ChannelSelect: {
      const select = convertSelect(field, options);
      return select && { ...select, required: field.required ?? true };
    }
    default:
      return undefined;
  }
}

/** Convert a modal interaction response, omitting fields that cannot be displayed. */
export function fromDiscordModal(modal: APIModalInteractionResponseCallbackData, options: DiscordMessageConversionOptions = {}): ModalView {
  return {
    id: modal.custom_id,
    title: modal.title,
    components: modal.components.flatMap((component, index): ModalView["components"][number][] => {
      const id = `component:${index}`;
      if (component.type === ComponentType.TextDisplay) {
        return [
          { id, kind: "text-display", content: component.content },
        ];
      }
      // Action rows holding a text input are deprecated, but Discord still accepts them.
      const source = component.type === ComponentType.Label
        ? { child: component.component, label: component.label, description: component.description }
        : component.type === ComponentType.ActionRow && component.components[0]
          ? { child: component.components[0], label: component.components[0].label ?? "", description: undefined }
          : undefined;
      if (!source)
        return [];
      const field = convertField(source.child, options);
      const label: LabelView | undefined = field && {
        id,
        kind: "label",
        label: source.label,
        component: field,
        ...defined({ description: source.description }),
      };
      return label
        ? [label]
        : [];
    }),
  };
}
