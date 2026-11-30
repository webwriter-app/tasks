import { customElement } from "lit/decorators.js";
import { ChoiceGridHeader } from "./webwriter-grid-item";

/**
 * One choice of a `<webwriter-choice grid>`, shown as a column header, such as "Agree": a direct child with a unique
 * `id` and one `<p>`. Columns come before the rows, in display order.
 */
@customElement("webwriter-choice-column")
export class WebwriterChoiceColumn extends ChoiceGridHeader {}
