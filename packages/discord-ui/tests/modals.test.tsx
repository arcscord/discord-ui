import type { ModalView } from "@arcscord/discord-ui-core";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Modal } from "../src";

const modal: ModalView = {
  id: "confess",
  title: "Se confier",
  components: [
    {
      id: "a",
      kind: "label",
      label: "Ce que tu attends",
      component: {
        id: "replies",
        kind: "radio-group",
        options: [
          { label: "Un avis", value: "open", default: true },
        ],
      },
    },
    {
      id: "b",
      kind: "label",
      label: "Sensible",
      description: "Replie ton texte",
      component: { id: "sensitive", kind: "checkbox" },
    },
  ],
};

describe("modals", () => {
  it("renders every modal field", () => {
    const html = renderToStaticMarkup(createElement(Modal, { modal }));
    expect(html).toContain("Se confier");
    expect(html).toContain("type=\"radio\"");
    expect(html).toContain("Replie ton texte");
  });
});
