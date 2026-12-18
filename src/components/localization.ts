import type { msg } from "@lit/localize";
import { runtimeMsg } from "@lit/localize/internal/runtime-msg.js";
import { LitElementWw, type OptionDeclaration } from "@webwriter/lit";
import { localizer, type LocalizeOptions } from "@webwriter/lit/localize";
import { Permissions } from "@webwriter/lit/permissions";
import type { PropertyValues } from "lit";
import { templates as de } from "../../localization/generated/de";
import { templates as es } from "../../localization/generated/es";
import { templates as fr } from "../../localization/generated/fr";
import { templates as it } from "../../localization/generated/it";
import { templates as nl } from "../../localization/generated/nl";
import { sourceLocale, targetLocales } from "../../localization/generated/locale-codes";

/** The languages of one widget instance: it follows the `lang` of the element or of its ancestors. */
const localizeOptions: LocalizeOptions = {
	sourceLocale,
	targetLocales,
	load: locale => import(`../../localization/generated/${locale}.ts`),
	drawer: true,
};

const translations = new Map(Object.entries({ de, es, fr, it, nl }));
const fallbacks = new Map(Object.entries({ de, es, fr, it, nl }));

// Reuse Lit's message IDs and template substitution without setting a global locale.
export function messageFor(locale = ""): typeof msg {
	const tag = locale.toLowerCase();
	const templates = translations.get(tag) ?? fallbacks.get(tag.split("-")[0]);
	return runtimeMsg.bind(null, templates) as typeof msg;
}

export class QuizElement extends LitElementWw {
	localize = localizer(this, localizeOptions);
	#permissions = new Permissions(this);

	/** True in edit mode. The widget renders again when the mode changes. */
	protected get editing() {
		return this.#permissions.editing;
	}

	/** Keep applicable options in declaration order, with checkboxes and switches before buttons. */
	protected visibleOptions(options: Record<string, OptionDeclaration>, omitted: string[] = []) {
		const order = (declaration: OptionDeclaration) => declaration.type === "button" || declaration.type === "file" ? 2 : Number(declaration.type === "checkbox" || declaration.type === "switch");
		return Object.fromEntries(Object.entries(options)
			.filter(([name]) => !omitted.includes(name))
			.sort(([, a], [, b]) => order(a) - order(b)));
	}

	protected get msg() {
		return this.localize.msg;
	}

	/**
	 * Puts the caret into authored content of this widget, such as a paragraph that a control just
	 * added. As WebWriter's guide on selection asks, this waits until the editor has handled the
	 * click on the control, then moves the focus away from the widget, then sets the selection.
	 */
	protected placeCaret(node: Node) {
		setTimeout(() => {
			if (!node.isConnected || !this.contains(node)) return;
			const active = this.shadowRoot?.activeElement;
			if (active instanceof HTMLElement) active.blur();
			this.ownerDocument.getSelection()?.collapse(node, 0);
		});
	}

	protected updated(changed: PropertyValues) {
		super.updated(changed);
		if (changed.has("editable")) this.refreshDrawer();
	}

	protected refreshDrawer() {
		this.dispatchEvent(new Event("optionschange", { bubbles: true }));
	}
}
