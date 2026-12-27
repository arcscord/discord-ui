<script module lang="ts">
  import type { ModalHandlers, ModalView } from "@arcscord/discord-ui-core";

  export type ModalProps = ModalHandlers & { modal: ModalView; referenceTime?: string | undefined };
</script>

<script lang="ts">
  import { collectModalValues, defaultDisplayOptions, invalidModalFields, modalSelectMenu } from "@arcscord/discord-ui-core";
  import { getDisplayOptions } from "../display-context.js";
  import SelectMenu from "./SelectMenu.svelte";
  import TextDisplay from "./TextDisplay.svelte";

  const { modal, referenceTime, onSubmit, onClose }: ModalProps = $props();
  const display = getDisplayOptions();
  const labels = $derived({
    ...defaultDisplayOptions.labels,
    ...display().labels,
  });
  const uid = $props.id();
  // Selections and errors belong to one modal ID.
  const modalId = $derived(modal.id);
  const selections = $derived.by(() => {
    void modalId;
    return new Map<string, string[]>();
  });
  let failed = $state.raw<{ id: string; fields: ReadonlyMap<string, string> }>({
    id: "",
    fields: new Map(),
  });
  const errors = $derived(failed.id === modalId
    ? failed.fields
    : new Map<string, string>());

  function submit(event: SubmitEvent): void {
    event.preventDefault();
    const values = collectModalValues(modal, new FormData(event.currentTarget as HTMLFormElement), selections);
    failed = {
      id: modal.id,
      fields: invalidModalFields(modal, values),
    };
    if (!failed.fields.size)
      onSubmit?.(values, modal.id);
  }
</script>

{#key modal.id}
  <form class="dui-modal" aria-labelledby={`${uid}-title`} onsubmit={submit}>
    <div class="dui-modal-header">
      <h2 id={`${uid}-title`}>{modal.title}</h2>
      <button type="button" class="dui-modal-close" aria-label={labels.closeModal} onclick={() => onClose?.(modal.id)}>×</button>
    </div>
    {#each modal.components as component (component.id)}
      {#if component.kind === "text-display"}
        <TextDisplay content={component.content} {referenceTime} />
      {:else}
        {@const field = component.component}
        {@const id = `${uid}-${component.id}`}
        {@const required = "required" in field && field.required}
        <!-- Svelte trims a literal leading space, which the other renderers keep. -->
        <!-- eslint-disable-next-line svelte/no-useless-mustaches -->
        {#snippet title()}{component.label}{#if required}<span class="dui-modal-required" aria-hidden="true">{" *"}</span>{/if}{/snippet}
        {@const error = errors.get(field.id)}
        {@const describedBy = [
          component.description
            ? `${id}-description`
            : "",
          error
            ? `${id}-error`
            : "",
        ].join(" ").trim() || undefined}
        {#snippet description()}{#if component.description}<small id={`${id}-description`}>{component.description}</small>{/if}{#if error}<span id={`${id}-error`} class="dui-modal-error" role="alert">{error === "required"
          ? labels.requiredField
          : labels.invalidSelection}</span>{/if}{/snippet}
        {#if field.kind === "checkbox"}
          <label class="dui-modal-choice">
            <input type="checkbox" aria-describedby={describedBy} name={field.id} value="true" defaultChecked={field.default} disabled={field.disabled} />
            <span><span class="dui-modal-label">{component.label}</span>{@render description()}</span>
          </label>
        {:else if field.kind === "radio-group" || field.kind === "checkbox-group"}
          <fieldset class="dui-modal-field" aria-describedby={describedBy} disabled={field.disabled}>
            <legend class="dui-modal-label">{@render title()}</legend>
            {@render description()}
            {#each field.options as option (option.value)}
              <label class="dui-modal-choice">
                <input type={field.kind === "radio-group"
                  ? "radio"
                  : "checkbox"} name={field.id} value={option.value} defaultChecked={option.default} required={field.kind === "radio-group" && field.required} />
                <span>{option.label}{#if option.description}<small>{option.description}</small>{/if}</span>
              </label>
            {/each}
          </fieldset>
        {:else if field.kind === "text-input" || field.kind === "file-upload"}
          <div class="dui-modal-field">
            <label class="dui-modal-label" for={id}>{@render title()}</label>
            {@render description()}
            {#if field.kind === "file-upload"}
              <input {id} aria-describedby={describedBy} class="dui-modal-input" type="file" name={field.id} accept={field.accept?.join(",")} multiple={(field.maxValues ?? 1) > 1} {required} disabled={field.disabled} />
            {:else if field.style === "paragraph"}
              <textarea {id} aria-describedby={describedBy} class="dui-modal-input" name={field.id} placeholder={field.placeholder} defaultValue={field.value ?? ""} minlength={field.minLength} maxlength={field.maxLength} {required} disabled={field.disabled}></textarea>
            {:else}
              <input {id} aria-describedby={describedBy} class="dui-modal-input" type="text" name={field.id} placeholder={field.placeholder} defaultValue={field.value ?? ""} minlength={field.minLength} maxlength={field.maxLength} {required} disabled={field.disabled} />
            {/if}
          </div>
        {:else}
          <div class="dui-modal-field" role="group" aria-labelledby={id} aria-describedby={describedBy}>
            <span {id} class="dui-modal-label">{@render title()}</span>
            {@render description()}
            <SelectMenu menu={modalSelectMenu(field)} onChange={values => selections.set(field.id, values)} />
          </div>
        {/if}
      {/if}
    {/each}
    <div class="dui-modal-footer">
      <button type="button" class="dui-component-button dui-button-secondary" onclick={() => onClose?.(modal.id)}>{labels.cancel}</button>
      <button type="submit" class="dui-component-button dui-button-primary">{labels.submit}</button>
    </div>
  </form>
{/key}
