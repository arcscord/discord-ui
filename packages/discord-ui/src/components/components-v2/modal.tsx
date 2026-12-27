import type { LabelView, ModalHandlers, ModalView } from "@arcscord/discord-ui-core";
import type { FormEvent } from "react";
import { collectModalValues, invalidModalFields, modalSelectMenu } from "@arcscord/discord-ui-core";
import { useId, useRef, useState } from "react";
import { defaults, useDisplayOptions } from "../display-context";
import { TextDisplay } from "./primitives";
import { SelectMenu } from "./select-menu";

export type ModalProps = ModalHandlers & { modal: ModalView; referenceTime?: string | undefined };

export function Modal(props: ModalProps) {
  // Remount on another modal so native fields and selections start fresh.
  return <ModalForm key={props.modal.id} {...props} />;
}

function ModalForm({ modal, referenceTime, onSubmit, onClose }: ModalProps) {
  const { labels } = useDisplayOptions();
  const baseId = useId();
  const selectionsRef = useRef(new Map<string, string[]>());
  const [errors, setErrors] = useState<ReadonlyMap<string, string>>(() => new Map());

  function submit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const values = collectModalValues(modal, new FormData(event.currentTarget), selectionsRef.current);
    const invalid = invalidModalFields(modal, values);
    setErrors(invalid);
    if (!invalid.size)
      onSubmit?.(values, modal.id);
  }

  function renderField({ id: labelId, label, description, component: field }: LabelView) {
    const id = `${baseId}-${labelId}`;
    const required = "required" in field && field.required;
    const title = (
      <>
        {label}
        {required
          ? <span className="dui-modal-required" aria-hidden="true"> *</span>
          : null}
      </>
    );
    const describedBy = [
      description
        ? `${id}-description`
        : "",
      errors.has(field.id)
        ? `${id}-error`
        : "",
    ].join(" ").trim() || undefined;
    const help = (
      <>
        {description
          ? <small id={`${id}-description`}>{description}</small>
          : null}
        {errors.has(field.id)
          ? (
              <span id={`${id}-error`} className="dui-modal-error" role="alert">
                {errors.get(field.id) === "required"
                  ? labels.requiredField ?? defaults.labels.requiredField
                  : labels.invalidSelection ?? defaults.labels.invalidSelection}
              </span>
            )
          : null}
      </>
    );
    if (field.kind === "checkbox") {
      return (
        <label key={labelId} className="dui-modal-choice">
          <input type="checkbox" aria-describedby={describedBy} name={field.id} value="true" defaultChecked={field.default} disabled={field.disabled} />
          <span>
            <span className="dui-modal-label">{label}</span>
            {help}
          </span>
        </label>
      );
    }
    if (field.kind === "radio-group" || field.kind === "checkbox-group") {
      return (
        <fieldset key={labelId} className="dui-modal-field" aria-describedby={describedBy} disabled={field.disabled}>
          <legend className="dui-modal-label">{title}</legend>
          {help}
          {field.options.map(option => (
            <label key={option.value} className="dui-modal-choice">
              <input
                type={field.kind === "radio-group"
                  ? "radio"
                  : "checkbox"}
                name={field.id}
                value={option.value}
                defaultChecked={option.default}
                required={field.kind === "radio-group" && field.required}
              />
              <span>
                {option.label}
                {option.description
                  ? <small>{option.description}</small>
                  : null}
              </span>
            </label>
          ))}
        </fieldset>
      );
    }
    if (field.kind === "text-input" || field.kind === "file-upload") {
      return (
        <div key={labelId} className="dui-modal-field">
          <label className="dui-modal-label" htmlFor={id}>{title}</label>
          {help}
          {field.kind === "file-upload"
            ? <input id={id} aria-describedby={describedBy} className="dui-modal-input" type="file" name={field.id} accept={field.accept?.join(",")} multiple={(field.maxValues ?? 1) > 1} required={required} disabled={field.disabled} />
            : field.style === "paragraph"
              ? <textarea id={id} aria-describedby={describedBy} className="dui-modal-input" name={field.id} placeholder={field.placeholder} defaultValue={field.value} minLength={field.minLength} maxLength={field.maxLength} required={required} disabled={field.disabled} />
              : <input id={id} aria-describedby={describedBy} className="dui-modal-input" type="text" name={field.id} placeholder={field.placeholder} defaultValue={field.value} minLength={field.minLength} maxLength={field.maxLength} required={required} disabled={field.disabled} />}
        </div>
      );
    }
    return (
      <div key={labelId} className="dui-modal-field" role="group" aria-labelledby={id} aria-describedby={describedBy}>
        <span id={id} className="dui-modal-label">{title}</span>
        {help}
        <SelectMenu menu={modalSelectMenu(field)} onChange={values => void selectionsRef.current.set(field.id, values)} />
      </div>
    );
  }

  return (
    <form className="dui-modal" aria-labelledby={`${baseId}-title`} onSubmit={submit}>
      <div className="dui-modal-header">
        <h2 id={`${baseId}-title`}>{modal.title}</h2>
        <button type="button" className="dui-modal-close" aria-label={labels.closeModal ?? defaults.labels.closeModal} onClick={() => onClose?.(modal.id)}>×</button>
      </div>
      {modal.components.map(component => component.kind === "text-display"
        ? <TextDisplay key={component.id} content={component.content} referenceTime={referenceTime} />
        : renderField(component))}
      <div className="dui-modal-footer">
        <button type="button" className="dui-component-button dui-button-secondary" onClick={() => onClose?.(modal.id)}>{labels.cancel ?? defaults.labels.cancel}</button>
        <button type="submit" className="dui-component-button dui-button-primary">{labels.submit ?? defaults.labels.submit}</button>
      </div>
    </form>
  );
}
