import type { SelectMenuView } from "../model/components";
import type { ModalFieldView, ModalSelectView, ModalValues, ModalView } from "../model/modal";
import { defaultSelectValues, selectOptions } from "./select-menus";

export type ModalFieldError = "required" | "count";

function selectedValues(menu: ModalSelectView, selection: readonly string[] | undefined): string[] {
  // Same filtering as the select menu, so hidden defaults are never submitted.
  const available = new Set(selectOptions(menu).map(option => option.value));
  return [
    ...new Set(selection ?? defaultSelectValues(menu)),
  ].filter(value => available.has(value)).slice(0, Math.min(25, Math.max(1, menu.maxValues ?? 1)));
}

function fieldValues(field: ModalFieldView, data: { getAll: (name: string) => (string | { name: string })[] }, selections: ReadonlyMap<string, readonly string[]>): string[] {
  // Browsers leave disabled controls out of a form; selects follow the same rule.
  if (field.disabled)
    return [];
  if (field.kind === "text-input" || field.kind === "checkbox" || field.kind === "radio-group" || field.kind === "checkbox-group")
    return data.getAll(field.id).map(String);
  if (field.kind === "file-upload") {
    return data.getAll(field.id).flatMap(file => typeof file === "string" || !file.name
      ? []
      : [file.name]);
  }
  return selectedValues(field, selections.get(field.id));
}

/** Read what the modal's native fields and select menus currently hold. */
export function collectModalValues(modal: ModalView, data: { getAll: (name: string) => (string | { name: string })[] }, selections: ReadonlyMap<string, readonly string[]> = new Map()): ModalValues {
  return Object.fromEntries(modal.components.flatMap((component): [string, string[]][] => component.kind === "label"
    ? [
        [
          component.component.id,
          fieldValues(component.component, data, selections),
        ],
      ]
    : []));
}

/** Fields that must block submission: empty while required, or outside their selection limits. Keyed by field ID. */
export function invalidModalFields(modal: ModalView, values: ModalValues): Map<string, ModalFieldError> {
  const errors = new Map<string, ModalFieldError>();
  for (const component of modal.components) {
    if (component.kind !== "label" || component.component.disabled || component.component.kind === "checkbox")
      continue;
    const field = component.component;
    const count = (Object.hasOwn(values, field.id)
      ? values[field.id]!
      : []).filter(Boolean).length;
    if (!count) {
      if (field.required)
        errors.set(field.id, "required");
    }
    else if (("minValues" in field && count < (field.minValues ?? 0)) || ("maxValues" in field && count > (field.maxValues ?? count))) {
      errors.set(field.id, "count");
    }
  }
  return errors;
}

/** An optional select can be cleared again; select menus otherwise keep at least one value. */
export function modalSelectMenu(field: ModalSelectView): SelectMenuView {
  return field.required
    ? field
    : { ...field, minValues: field.minValues ?? 0 };
}
