import { customElement } from "lit/decorators.js";
import { ChoiceGridHeader } from "./webwriter-grid-item";

/**
 * One statement of a `<webwriter-choice grid>`, shown as a row header: a direct child with a unique `id` and one
 * `<p>`, after all columns, in display order.
 */
@customElement("webwriter-choice-row")
export class WebwriterChoiceRow extends ChoiceGridHeader {}
