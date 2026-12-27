import type { SelectMenuView, TextDisplayView } from "./components";

export type TextInputView = { id: string; kind: "text-input"; style?: "short" | "paragraph"; placeholder?: string; value?: string; required?: boolean; minLength?: number; maxLength?: number; disabled?: boolean };
export type ChoiceOptionView = { value: string; label: string; description?: string; default?: boolean };
export type RadioGroupView = { id: string; kind: "radio-group"; options: readonly ChoiceOptionView[]; required?: boolean; disabled?: boolean };
export type CheckboxGroupView = { id: string; kind: "checkbox-group"; options: readonly ChoiceOptionView[]; minValues?: number; maxValues?: number; required?: boolean; disabled?: boolean };
export type CheckboxView = { id: string; kind: "checkbox"; default?: boolean; disabled?: boolean };
export type FileUploadView = { id: string; kind: "file-upload"; accept?: readonly string[]; minValues?: number; maxValues?: number; required?: boolean; disabled?: boolean };
export type ModalSelectView = SelectMenuView & { required?: boolean };
export type ModalFieldView = TextInputView | RadioGroupView | CheckboxGroupView | CheckboxView | FileUploadView | ModalSelectView;
export type LabelView = { id: string; kind: "label"; label: string; description?: string; component: ModalFieldView };
export type ModalView = { id: string; title: string; components: readonly (LabelView | TextDisplayView)[] };
/** Submitted values keyed by field ID. A checked checkbox yields `["true"]`, files yield their names. */
export type ModalValues = Record<string, string[]>;
export type ModalHandlers = {
  onSubmit?: ((values: ModalValues, modalId: string) => void) | undefined;
  onClose?: ((modalId: string) => void) | undefined;
};
