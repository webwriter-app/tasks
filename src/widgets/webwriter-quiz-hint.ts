import { css, html } from "lit";
import { customElement } from "lit/decorators.js";
import { styleMap } from "lit/directives/style-map.js";
import { QuizElement } from "../components/localization";

declare global {
	interface HTMLElementTagNameMap {
		"webwriter-quiz-hint": WebwriterQuizHint;
	}
}

/**
 * A hint that learners open on request: `<webwriter-quiz-hint slot="hint">` with one or more `<p>`, the first child
 * of a task.
 *
 * @slot - One or more `<p>`.
 */
@customElement("webwriter-quiz-hint")
export class WebwriterQuizHint extends QuizElement {
	static styles = css`
		slot {
			display: inline-block !important;
			min-width: 10ch;
		}

		::slotted(p) {
			min-block-size: 1lh;
			margin-block: 0;
		}

		::slotted(p:not(:first-child)) {
			margin-block-start: 0.5em;
		}
	`;

	render() {
		return html`<slot style=${styleMap({ "--ww-placeholder": `"${this.msg("Hint")}"` })}></slot>`;
	}
}
