<!-- webwriter:metadata:start -->
# Tasks (`@webwriter/tasks@3.1.3`)
[License: MIT](LICENSE) · Version 3.1.3 · `npm install @webwriter/tasks`

Create interactive quizzes with multiple-choice, ordering, free-text, highlighting, and speech tasks.
<!-- webwriter:metadata:end -->

<!-- webwriter:manual:start -->
Interactive tasks for worksheets, quizzes and self-tests. Each task element is a complete card that goes directly into the document, one after another; items, columns, hints, feedback and grid items are only parts inside a task. Headings and other content may stand between tasks. A task checks itself, unless the document has a `<webwriter-quiz-results>`, which submits and scores the tasks before it as one quiz. Buttons and helper texts follow the `lang` of the task or document, so write only the prompt and content in the learners' language.

## Which task to use

- One or several correct options, true/false, or a survey row by row: `<webwriter-choice>` (`mode`, `grid`).
- Words to find in a text: `<webwriter-mark>`. Blanks in a text or table: `<webwriter-gap>`.
- A short typed answer or a written response: `<webwriter-text>`. A number, estimate or date: `<webwriter-numeric>`.
- Steps in sequence: `<webwriter-order>`. Pairs: `<webwriter-pairing>`. Sorting into groups: `<webwriter-categorize>`.
- On a picture: click regions or place labels with `<webwriter-image>`; drag pieces onto zones with `<webwriter-image-placements>`; free sketching with `<webwriter-drawing>`.
- Listening and typing: `<webwriter-dictation>`. Speaking: `<webwriter-speech>`.

## Markup

Every task has the same frame, in this order: an optional `<webwriter-quiz-hint slot="hint">`, then `<p slot="prompt">`, then the answer content, then an optional `<webwriter-quiz-feedback slot="feedback">`. The feedback appears after checking and is the same whatever the learner answered, so explain the answer instead of judging it: never "Correct!" or "Well done". Parts that an answer key refers to need unique `id`s; use readable ones such as `q3-a`. Write `solution`, `markers`, `categories`, `choices` and other JSON attributes as plain JSON, in single quotes (`solution='["s1","s2"]'`) or with `&quot;` as in the examples.

Each task's `grading-method` describes its own scoring methods. Every task also takes `self-assess`, where learners tick the criteria of `rubric` after submitting, and `ungraded`, which gives no score.

## Limits

- `<webwriter-text>` accepts one answer in plain markup. For alternatives, add `use-regex` and write a pattern such as `^(1789|seventeen eighty-nine)$`.
- Speech grading needs browser speech recognition and a `transcript`; dictation needs an `<audio>` with a `src` and a `transcript`. Without them these tasks give no score.
- Drawings and open written answers are never checked automatically: use `grading-method="completion"`, `"self-assess"` with a `rubric`, or `"ungraded"`.
- Older documents contain forms that still work but should not be written: `<webwriter-true-false>`, `<webwriter-grid-item>` as choice grid headers (with `columns` and `rows` on the task) or as categorize answers, pairing items outside the two `<webwriter-pairing-column>` elements, and `distractors` on gap items.
<!-- webwriter:manual:end -->

<!-- webwriter:reference:start -->
## Usage
Each widget is a custom element with a script and a stylesheet. From a CDN:

```html
<link href="https://cdn.jsdelivr.net/npm/@webwriter/tasks/dist/widgets/webwriter-quiz-results.css" rel="stylesheet">
<script type="module" src="https://cdn.jsdelivr.net/npm/@webwriter/tasks/dist/widgets/webwriter-quiz-results.js"></script>
<webwriter-quiz-results></webwriter-quiz-results>
```

With a bundler, run `npm install @webwriter/tasks` and import `@webwriter/tasks/widgets/webwriter-quiz-results.js`.

## `WebwriterQuizHint` (`<webwriter-quiz-hint>`)

A hint that learners open on request: `<webwriter-quiz-hint slot="hint">` with one or more `<p>`, the first child
of a task.

**Slots:**
- default: One or more `<p>`.

**Events:** `optionschange`

**Editing config:** `group: containerinline` · `isolating: true` · `split: line` · `content: p+` · `uninsertable: true` · `label: Hint`

## `WebwriterQuizFeedback` (`<webwriter-quiz-feedback>`)

Feedback shown after submitting, the same for every answer: `<webwriter-quiz-feedback slot="feedback">`, the last
child of a task or of `<webwriter-quiz-results>`.

**Slots:**
- default: Paragraphs, lists and other flow content.

**Events:** `optionschange`

**Editing config:** `split: line` · `content: flow+` · `uninsertable: true` · `label: Feedback`

## `WebwriterChoice` (`<webwriter-choice>`)

A selection task: learners pick one option (`mode="single"`), any number (`multiple`, the default) or True or False
(`true-false`), or answer per row of a table (`grid`). After the prompt, author two or more
`<webwriter-choice-item id="…">` options, with the correct IDs in `solution`; `randomize-order` shuffles them.
True-false: the prompt is the statement, followed by two empty items.

Grid: `<webwriter-choice-column id="…">` children (the choices), then `<webwriter-choice-row id="…">` children (the
statements). With `grading-method="ungraded"` and no `solution`, a grid is a survey or rating scale.

| Name (Attribute Name) | Type | Description | Default |
| :-- | :-- | :-- | :-- |
| `mode` | `"single" \| "multiple" \| "true-false"` | `multiple`: any number of options, in a grid per row; `single`: one (only the first correct option counts), in a grid one column per row, so use it when each row has one answer; `true-false`: True and False buttons, not in a grid. | `"multiple"` |
| `gradingMethod` (`grading-method`) | `"pass-fail" \| "partial" \| "partial-cell" \| "self-assess" \| "ungraded" \| "accuracy"` | `pass-fail`: all or nothing; `partial`: right choices add, wrong ones subtract (in a grid, credit per correct row); `partial-cell`: credit per cell, in multi-select grids; `accuracy`: legacy. | `"pass-fail"` |
| `solution` | `{ [id: string]: boolean } \| Record<string, string[]>` | JSON answer key: `{"a":true,"c":true}` by option ID; true-false `{"true":true}` or `{"false":true}` (default true); grid `{"row-1":["col-2"]}`, from row ID to column IDs. | `{}` |
| `ungraded` | `boolean` | Grid only: the same as `grading-method="ungraded"`, which is preferred; the two stay in sync. | `false` |
| `grid` | `boolean` | Shows the task as a table, built from the children that the element description names. | `false` |

**Shared attributes:** `label`, `points`, `hide-scoring`, `rubric` (see Shared attributes).

**Legacy attributes:** `feedback` (read in old documents; do not use them).

**Signals:**
- `score` (number): Share of the points reached, 0 to 1; 0 until submitted and when ungraded.
- `complete` (boolean): Whether the task was submitted.

**Properties:**
- `signals`: The published signals that `static signals` declares.

**Slots:**
- default: The `<webwriter-choice-item>` options, or in a grid the columns and rows.
- `prompt`: Required: one `<p>` with the question or instruction.
- `hint`: Optional `<webwriter-quiz-hint>` as the first child.
- `feedback`: Optional `<webwriter-quiz-feedback>` as the last child.

**Events:** `optionschange`

**CSS parts:**
- `card`: The card that holds the task.
- `title`: The generated task label ("#1").
- `prompt`: The prompt of the task.
- `answer`: The area with the answer controls.
- `result`: The correctness and points shown after submitting.
- `feedback`: The author's feedback in a popover.

**Methods:** `checkValidity()`, `checkAnswer(detailedFeedback)`, `reset()`, `showScore(score, submitted)`

**Editing config:** `category: Select` · `isolating: true` · `uninsertable: true` · `split: line` · `content: webwriter-quiz-hint? p (webwriter-choice-item{2,} \| webwriter-choice-column+ webwriter-choice-row+ webwriter-grid-item*) webwriter-quiz-feedback?` · `resize: inline` · `label: Single/Multiple Choice`

## `WebwriterChoiceColumn` (`<webwriter-choice-column>`)

One choice of a `<webwriter-choice grid>`, shown as a column header, such as "Agree": a direct child with a unique
`id` and one `<p>`. Columns come before the rows, in display order.

**Shared attributes:** `placeholder` (see Shared attributes).

**Slots:**
- default: One block such as `<p>`.

**Events:** `optionschange`

**Editing config:** `isolating: false` · `split: self` · `resize: inline` · `content: (flow \| img \| widget \| widgetinline)` · `uninsertable: true` · `propagateEvents: mousedown, keydown, keypress, keyup, beforeinput, input, compositionstart, compositionupdate, compositionend` · `label: Choice column`

## `WebwriterChoiceRow` (`<webwriter-choice-row>`)

One statement of a `<webwriter-choice grid>`, shown as a row header: a direct child with a unique `id` and one
`<p>`, after all columns, in display order.

**Shared attributes:** `placeholder` (see Shared attributes).

**Slots:**
- default: One block such as `<p>`.

**Events:** `optionschange`

**Editing config:** `isolating: false` · `split: self` · `resize: block` · `content: (flow \| img \| widget \| widgetinline)` · `uninsertable: true` · `propagateEvents: mousedown, keydown, keypress, keyup, beforeinput, input, compositionstart, compositionupdate, compositionend` · `label: Choice row`

## `WebwriterChoiceItem` (`<webwriter-choice-item>`)

One option of a `<webwriter-choice>`: a direct child with a unique `id`, which the task's `solution` refers to, and
one block of content, usually a `<p>`. Options take no hints.

| Name (Attribute Name) | Type | Description | Default |
| :-- | :-- | :-- | :-- |
| `feedbackSelected` (`feedback-selected`) | `string` | Plain-text feedback shown under this option after submitting if the learner selected it. In a quiz, only with `detailed-feedback`. | `""` |
| `feedbackNotSelected` (`feedback-not-selected`) | `string` | Plain-text feedback shown under this option after submitting if the learner did not select it. In a quiz, only with `detailed-feedback`. | `""` |

**Slots:**
- default: One block such as `<p>`.

**Events:** `optionschange`

**Editing config:** `isolating: false` · `split: self` · `content: webwriter-quiz-hint? (flow \| img \| widget \| widgetinline)` · `uninsertable: true` · `label: Choice Item`

## `WebwriterOrder` (`<webwriter-order>`)

A sequencing task: learners drag or move the items into the correct order; they see them shuffled. After the
prompt, author two or more `<webwriter-order-item id="…">` children in their correct order and list the same IDs in
`solution`. Without `solution`, the authored order counts.

| Name (Attribute Name) | Type | Description | Default |
| :-- | :-- | :-- | :-- |
| `direction` | `"ascending" \| "descending"` | `ascending`: the top position is 1 (or A, I); `descending`: the top position has the highest number, as in a ranking from last to first. | `"ascending"` |
| `numberingStyle` (`numbering-style`) | `"none" \| "numeric" \| "alphabetic" \| "roman"` | Position labels: `numeric` 1. 2. 3., `alphabetic` A. B. C., `roman` I. II. III., or `none`. | `"numeric"` |
| `gradingMethod` (`grading-method`) | `"pass-fail" \| "partial-position" \| "partial-relative" \| "self-assess" \| "ungraded"` | `pass-fail`: every item in place; `partial-position`: credit per item in its place; `partial-relative` (legacy `partial-sequence`): credit per pair of items in the right order. | `"pass-fail"` |
| `acceptReverse` (`accept-reverse`) | `boolean` | Whether the reversed sequence also counts as correct, for sequences that may be read in either direction. | `false` |
| `solution` | `string[]` | JSON array of the item IDs in their correct order, such as `["step-1","step-2","step-3"]`. Omit it to make the authored order correct; `[]` accepts nothing. | `[]` |

**Shared attributes:** `label`, `points`, `hide-scoring`, `rubric` (see Shared attributes).

**Legacy attributes:** `feedback` (read in old documents; do not use them).

**Signals:**
- `score` (number): Share of the points reached, 0 to 1; 0 until submitted and when ungraded.
- `complete` (boolean): Whether the task was submitted.

**Properties:**
- `signals`: The published signals that `static signals` declares.

**Slots:**
- default: The `<webwriter-order-item>` children.
- `prompt`: Required: one `<p>` with the question or instruction.
- `hint`: Optional `<webwriter-quiz-hint>` as the first child.
- `feedback`: Optional `<webwriter-quiz-feedback>` as the last child.

**Events:** `optionschange`

**CSS parts:**
- `card`: The card that holds the task.
- `title`: The generated task label ("#1").
- `prompt`: The prompt of the task.
- `answer`: The area with the answer controls.
- `result`: The correctness and points shown after submitting.
- `feedback`: The author's feedback in a popover.

**Methods:** `checkValidity()`, `reset()`, `checkAnswer(detailedFeedback)`

**Editing config:** `uninsertable: true` · `isolating: true` · `split: line` · `content: webwriter-quiz-hint? p webwriter-order-item{2,} webwriter-quiz-feedback?` · `resize: inline` · `label: Sequence`

## `WebwriterOrderItem` (`<webwriter-order-item>`)

One item of a `<webwriter-order>`: a direct child with a unique `id`, which the task's `solution` refers to, and
one block of content, usually a `<p>`. Items take no hints.

**Slots:**
- default: One block such as `<p>`.

**Events:** `optionschange`

**Editing config:** `isolating: false` · `split: self` · `content: webwriter-quiz-hint? (flow \| img \| widget \| widgetinline)` · `uninsertable: true` · `label: Sequence item`

## `WebwriterSpeech` (`<webwriter-speech>`)

A speaking task: learners record a spoken answer. With `transcript`, browser speech recognition compares their
words with it (not every browser supports it). For free speaking, use `grading-method="self-assess"` with a
`rubric`, or `"ungraded"`. It needs only the prompt as content.

| Name (Attribute Name) | Type | Description | Default |
| :-- | :-- | :-- | :-- |
| `speechLanguage` (`speech-language`) | `string` | BCP 47 language of the expected speech, such as `en-GB` or `fr`. Defaults to the `lang` of the task or document. | `""` |
| `transcript` | `string` | The words learners are expected to say, as plain text; needed for automatic grading. | `""` |
| `required` | `boolean` | Learners have to record something before they can submit. | `false` |
| `src` | `string \| null` | URL of a learner recording to show as the answer already given. Rarely needed. | `null` |
| `solution` | `string` | Optional model recording, an audio URL or data URL, played to learners after submitting. Usually recorded in the editor. | `""` |
| `gradingMethod` (`grading-method`) | `"transcript" \| "partial" \| "ungraded" \| "self-assess"` | `transcript`: full points if the recognized words match `transcript`, ignoring case and punctuation; `partial`: credit per word. | `"transcript"` |

**Shared attributes:** `label`, `points`, `hide-scoring`, `rubric` (see Shared attributes).

**Legacy attributes:** `feedback` (read in old documents; do not use them).

**Signals:**
- `score` (number): Share of the points reached, 0 to 1; 0 until submitted and when ungraded.
- `complete` (boolean): Whether the task was submitted.

**Properties:**
- `signals`: The published signals that `static signals` declares.

**Slots:**
- `prompt`: Required: one `<p>` with the question or instruction.
- `hint`: Optional `<webwriter-quiz-hint>` as the first child.
- `feedback`: Optional `<webwriter-quiz-feedback>` as the last child.

**Events:** `optionschange`

**CSS parts:**
- `card`: The card that holds the task.
- `title`: The generated task label ("#1").
- `prompt`: The prompt of the task.
- `answer`: The area with the answer controls.
- `result`: The correctness and points shown after submitting.
- `feedback`: The author's feedback in a popover.

**Methods:** `checkAnswer(detailedFeedback)`, `checkValidity()`, `reset()`, `showScore(score, submitted)`

**Editing config:** `uninsertable: true` · `isolating: true` · `split: line` · `content: webwriter-quiz-hint? p webwriter-quiz-feedback?` · `resize: inline` · `label: Voice recording`

## `WebwriterText` (`<webwriter-text>`)

A typed-answer task. With `grading-method="exact"` (the default), the answer is checked against `solution`. For a
written response, set `grading-method` to `completion` (full points for any answer within the limits),
`self-assess` or `ungraded`; `solution` is then a model answer shown after submitting. It needs only the prompt as
content; `rows` sets the field height.

| Name (Attribute Name) | Type | Description | Default |
| :-- | :-- | :-- | :-- |
| `rows` | `number \| undefined` | Visible lines of the answer field, 1 to 50 (default 1). Use 4 or more for written responses. | - |
| `allowReaderResize` (`allow-reader-resize`) | `boolean` | Lets learners drag the answer field taller or shorter for themselves. | `false` |
| `minWords` (`min-words`) | `number` | Minimum words needed to submit; 0 for no limit. | `0` |
| `maxWords` (`max-words`) | `number` | Maximum words allowed to submit; 0 for no limit. | `0` |
| `minCharacters` (`min-characters`) | `number` | Minimum characters needed to submit; 0 for no limit. | `0` |
| `maxCharacters` (`max-characters`) | `number` | Maximum characters of the answer; 0 for no limit. | `0` |
| `placeholder` | `string` | Text shown in the empty answer field, such as `Your answer`. | `""` |
| `showWordCount` (`show-word-count`) | `boolean` | Shows the live word count under the field while learners write. | `false` |
| `ignorePunctuation` (`ignore-punctuation`) | `boolean` | Ignores punctuation and accents when comparing, so `ecole!` matches `école`. Not applied with `use-regex`. | `false` |
| `allowTypos` (`allow-typos`) | `boolean` | Accepts one wrong, missing or extra letter, two for answers of 8 or more characters; answers under 4 characters must match. Not applied with `use-regex`. | `false` |
| `useRegex` (`use-regex`) | `boolean` | Treats `solution` as a JavaScript regular expression tested against the trimmed answer, with the `i` flag under `ignore-case`. It is not anchored: write `^(Paris\|Lutetia)$` to accept exactly these answers. | `false` |
| `solution` | `string \| string[]` | The accepted answer as plain text, or the model answer when the grading is open-ended. Plain markup holds one answer; for alternatives use `use-regex`. | `""` |

**Shared attributes:** `ignore-case`, `label`, `points`, `hide-scoring`, `rubric` (see Shared attributes).

**Legacy attributes:** `correct-message`, `wrong-message`, `feedback` (read in old documents; do not use them).

**Signals:**
- `score` (number): Share of the points reached, 0 to 1; 0 until submitted and when ungraded.
- `complete` (boolean): Whether the task was submitted.

**Properties:**
- `gradingMethod`: How answers are scored.
- `signals`: The published signals that `static signals` declares.

**Slots:**
- `prompt`: Required: one `<p>` with the question or instruction.
- `hint`: Optional `<webwriter-quiz-hint>` as the first child.
- `feedback`: Optional `<webwriter-quiz-feedback>` as the last child.

**Events:** `optionschange`

**CSS parts:**
- `card`: The card that holds the task.
- `title`: The generated task label ("#1").
- `prompt`: The prompt of the task.
- `answer`: The area with the answer controls.
- `result`: The correctness and points shown after submitting.
- `feedback`: The author's feedback in a popover.

**Methods:** `focus()`, `checkValidity()`, `reset()`, `checkAnswer(detailedFeedback)`, `showScore(score, submitted)`

**Editing config:** `isolating: true` · `uninsertable: true` · `split: line` · `content: webwriter-quiz-hint? p webwriter-quiz-feedback?` · `resize: inline` · `label: Text`

## `WebwriterDictation` (`<webwriter-dictation>`)

A dictation task: learners listen to a recording and type what they hear, compared word by word with `transcript`.
After the prompt, add an `<audio controls src="…">` with the recording (its `lang` sets the recording language) and
optionally a second, slower `<audio>`. Without a playable recording or a transcript the task gives no score.

| Name (Attribute Name) | Type | Description | Default |
| :-- | :-- | :-- | :-- |
| `transcript` | `string` | The exact words of the recording, as plain text. | `""` |
| `playLimit` (`play-limit`) | `number` | How often learners may play each recording; 0 for unlimited. | `0` |
| `ignorePunctuation` (`ignore-punctuation`) | `boolean` | Ignores punctuation marks when comparing the words. | `false` |
| `allowTypos` (`allow-typos`) | `boolean` | Counts a word of 4 or more letters with one wrong, missing or extra letter as half an error instead of a whole one. | `false` |
| `gradingMethod` (`grading-method`) | `"partial" \| "pass-fail" \| "self-assess" \| "ungraded"` | `partial`: the share of transcript words typed right (missing, extra or changed words are errors); `pass-fail`: no errors. | `"partial"` |

**Shared attributes:** `ignore-case`, `label`, `points`, `hide-scoring`, `rubric` (see Shared attributes).

**Legacy attributes:** `feedback` (read in old documents; do not use them).

**Signals:**
- `score` (number): Share of the points reached, 0 to 1; 0 until submitted and when ungraded.
- `complete` (boolean): Whether the task was submitted.

**Properties:**
- `signals`: The published signals that `static signals` declares.

**Slots:**
- `prompt`: Required: one `<p>` with the question or instruction.
- `hint`: Optional `<webwriter-quiz-hint>` as the first child.
- `feedback`: Optional `<webwriter-quiz-feedback>` as the last child.

**Events:** `optionschange`

**CSS parts:**
- `card`: The card that holds the task.
- `title`: The generated task label ("#1").
- `prompt`: The prompt of the task.
- `answer`: The area with the answer controls.
- `result`: The correctness and points shown after submitting.
- `feedback`: The author's feedback in a popover.

**Methods:** `checkValidity()`, `checkAnswer(detailedFeedback)`, `showScore(score, submitted)`, `reset()`

**Editing config:** `isolating: true` · `split: line` · `content: webwriter-quiz-hint? p audio audio? webwriter-quiz-feedback?` · `resize: inline` · `uninsertable: true` · `label: Dictation`

## `WebWriterMark` (`<webwriter-mark>`)

A highlighting task: learners click the words of a text that fit the prompt, such as every verb. After the prompt,
put the text in one `<p>`; `solution` lists the correct words by position.

| Name (Attribute Name) | Type | Description | Default |
| :-- | :-- | :-- | :-- |
| `gradingMethod` (`grading-method`) | `"pass-fail" \| "partial" \| "self-assess" \| "ungraded"` | `pass-fail`: exactly the correct words; `partial` (legacy `f1`): right marks add, wrong ones subtract, minimum 0. | `"pass-fail"` |
| `hideTargetCount` (`hide-target-count`) | `boolean` | Hides from learners how many words they have to mark (shown by default). | `false` |
| `solution` | `number[]` | JSON array of zero-based word positions in the text, such as `[0,4]` for the 1st and 5th word. Words and numbers count, punctuation does not; `well-known` is two words. | `[]` |

**Shared attributes:** `label`, `points`, `hide-scoring`, `rubric` (see Shared attributes).

**Legacy attributes:** `feedback` (read in old documents; do not use them).

**Signals:**
- `score` (number): Share of the points reached, 0 to 1; 0 until submitted and when ungraded.
- `complete` (boolean): Whether the task was submitted.

**Properties:**
- `signals`: The published signals that `static signals` declares.

**Slots:**
- default: The `<p>` with the text.
- `prompt`: Required: one `<p>` with the question or instruction.
- `hint`: Optional `<webwriter-quiz-hint>` as the first child.
- `feedback`: Optional `<webwriter-quiz-feedback>` as the last child.

**Events:** `optionschange`

**CSS parts:**
- `card`: The card that holds the task.
- `title`: The generated task label ("#1").
- `prompt`: The prompt of the task.
- `answer`: The area with the answer controls.
- `result`: The correctness and points shown after submitting.
- `feedback`: The author's feedback in a popover.

**Methods:** `checkValidity()`, `checkAnswer(detailedFeedback)`, `reset()`

**Editing config:** `isolating: true` · `split: line` · `content: webwriter-quiz-hint? p p webwriter-quiz-feedback?` · `resize: inline` · `uninsertable: true` · `label: Highlights`

## `WebwriterGap` (`<webwriter-gap>`)

A fill-in-the-blanks task. After the prompt, write the text in `<p>` or `<table>` children and wrap each answer in
a `<webwriter-gap-item>`, whose text is the correct answer. `mode` sets how learners fill the gaps.

Grid (`grid` attribute): a table of `<webwriter-grid-item id="…">` children arranged by `columns`, `rows` and
`cells`; the cells listed in `gaps` are the blanks.

| Name (Attribute Name) | Type | Description | Default |
| :-- | :-- | :-- | :-- |
| `mode` | `"input" \| "drag-and-drop" \| "dropdown"` | How gaps without `choices` are filled; a gap with non-empty `choices` is a dropdown in every mode. `input`: learners type, so keep this default to mix typed gaps and dropdowns; `dropdown`: every gap without `choices` becomes a dropdown of all gap answers of the task (`choices="[]"` keeps a gap typed); `drag-and-drop`: learners drag the gap answers from a pool, but one gap with a `choices` attribute makes the whole task work as `input`. | `"input"` |
| `gradingMethod` (`grading-method`) | `"partial" \| "pass-fail" \| "partial-row" \| "self-assess" \| "ungraded"` | `partial`: credit per correct gap, typed or dropdown alike; `pass-fail`: all gaps correct; `partial-row`: grid only, credit per row with all its gaps correct. | `"partial"` |
| `ignorePunctuation` (`ignore-punctuation`) | `boolean` | Ignores punctuation and accents in typed answers. Dropdowns and dragged answers always match exactly. | `false` |
| `allowTypos` (`allow-typos`) | `boolean` | Accepts typed answers with one wrong, missing or extra letter, two for answers of 8 or more characters; answers under 4 characters must match. | `false` |
| `showColumnHeaders` (`show-column-headers`) | `boolean` | Grid only: learners see the header row from `columns`. On by default; saved markup cannot turn it off yet. | `true` |
| `showRowHeaders` (`show-row-headers`) | `boolean` | Grid only: learners see the header column from `rows`. On by default; saved markup cannot turn it off yet. | `true` |
| `columns` | `string[]` | Grid only: JSON array of the `<webwriter-grid-item>` IDs that head the columns, such as `["h-name","h-year"]`. | `[]` |
| `rows` | `string[]` | Grid only: JSON array of the `<webwriter-grid-item>` IDs that head the rows, top to bottom. | `[]` |
| `cells` | `string[][]` | Grid only: JSON array with one array per row of the cell item IDs in column order, such as `[["a1","a2"],["b1","b2"]]`. | `[]` |
| `gaps` | `string[]` | Grid only: JSON array of the cell IDs that are blanks. A blank's text is its answer (separate accepted alternatives with `\|`); the other cells show their text. | `[]` |
| `grid` | `boolean` | Shows the task as a table, built from the children that the element description names. | `false` |

**Shared attributes:** `ignore-case`, `label`, `points`, `hide-scoring`, `rubric` (see Shared attributes).

**Legacy attributes:** `feedback` (read in old documents; do not use them).

**Signals:**
- `score` (number): Share of the points reached, 0 to 1; 0 until submitted and when ungraded.
- `complete` (boolean): Whether the task was submitted.

**Properties:**
- `signals`: The published signals that `static signals` declares.

**Slots:**
- default: The text with the gaps, or in a grid the grid items.
- `prompt`: Required: one `<p>` with the question or instruction.
- `hint`: Optional `<webwriter-quiz-hint>` as the first child.
- `feedback`: Optional `<webwriter-quiz-feedback>` as the last child.

**Events:**
- `change`: Dispatched when learners move an answer into or out of a gap. Only in `drag-and-drop` mode.

**Other events:** `optionschange`

**CSS parts:**
- `card`: The card that holds the task.
- `title`: The generated task label ("#1").
- `prompt`: The prompt of the task.
- `answer`: The area with the answer controls.
- `result`: The correctness and points shown after submitting.
- `feedback`: The author's feedback in a popover.

**Methods:** `checkValidity()`, `reset()`, `checkAnswer(detailedFeedback)`

**Editing config:** `isolating: true` · `split: line` · `content: webwriter-quiz-hint? p ((p \| table)+ \| webwriter-grid-item+) webwriter-quiz-feedback?` · `resize: inline` · `uninsertable: true` · `label: Gap text`

## `WebwriterGapItem` (`<webwriter-gap-item>`)

One blank in the text of a `<webwriter-gap>`, written inline where the gap goes, such as
`<p>The capital of France is <webwriter-gap-item>Paris</webwriter-gap-item>.</p>`. Its plain text is the only
accepted answer (`|` is no separator here), so write the text so that no other answer fits, for example by giving
the base word in parentheses after a typed gap. With `choices`, learners pick from a dropdown instead of typing.

| Name (Attribute Name) | Type | Description | Default |
| :-- | :-- | :-- | :-- |
| `choices` | `string` | JSON array of wrong alternatives, such as `["Rome","Madrid"]`: the gap becomes a dropdown of these and the answer, shuffled, whatever the task's `mode`. `[]` keeps it a typed gap. | - |
| `placeholder` | `string` | Text shown in an empty typed gap, such as `verb` or `past tense`. | `""` |

**Legacy attributes:** `distractors` (read in old documents; do not use them).

**Slots:**
- default: The correct answer as plain text.

**Events:** `optionschange`

**Editing config:** `group: phrasing` · `inline: true` · `isolating: false` · `content: text*` · `uninsertable: true` · `label: Gap Item`

## `WebwriterPairing` (`<webwriter-pairing>`)

A matching task: learners connect items of a left column with items of a right column, such as terms with
definitions. After the prompt, author exactly two `<webwriter-pairing-column>` children holding
`<webwriter-pairing-item id="…">` items; `solution` lists the correct pairs. Items in no pair are distractors and
need no marking. Learners see the right column shuffled.

| Name (Attribute Name) | Type | Description | Default |
| :-- | :-- | :-- | :-- |
| `gradingMethod` (`grading-method`) | `"partial" \| "pass-fail" \| "self-assess" \| "ungraded"` | `partial`: credit per correct pair (wrong pairs cost nothing, but with `multiple-connections` they subtract); `pass-fail`: every pair correct and none wrong. | `"partial"` |
| `solution` | `[left: string, right: string][]` | JSON array of the correct pairs, each `[leftId, rightId]`, such as `[["t1","d1"],["t2","d2"]]`. | `[]` |
| `multipleConnections` (`multiple-connections`) | `boolean` | Lets an item connect to several items of the other column, such as one category with several examples. Without it, each item has at most one partner. | `false` |

**Shared attributes:** `label`, `points`, `hide-scoring`, `rubric` (see Shared attributes).

**Legacy attributes:** `feedback` (read in old documents; do not use them).

**Signals:**
- `score` (number): Share of the points reached, 0 to 1; 0 until submitted and when ungraded.
- `complete` (boolean): Whether the task was submitted.

**Properties:**
- `signals`: The published signals that `static signals` declares.

**Slots:**
- default: The two `<webwriter-pairing-column>` elements: left, then right.
- `prompt`: Required: one `<p>` with the question or instruction.
- `hint`: Optional `<webwriter-quiz-hint>` as the first child.
- `feedback`: Optional `<webwriter-quiz-feedback>` as the last child.

**Events:** `optionschange`

**CSS parts:**
- `card`: The card that holds the task.
- `title`: The generated task label ("#1").
- `prompt`: The prompt of the task.
- `answer`: The area with the answer controls.
- `result`: The correctness and points shown after submitting.
- `feedback`: The author's feedback in a popover.

**Methods:** `checkValidity()`, `checkAnswer(detailedFeedback)`, `reset()`

**Editing config:** `isolating: true` · `split: line` · `content: webwriter-quiz-hint? p webwriter-pairing-column{2} webwriter-quiz-feedback?` · `resize: inline` · `uninsertable: true` · `label: Pairing`

## `WebwriterPairingColumn` (`<webwriter-pairing-column>`)

One of the two columns of a `<webwriter-pairing>`, the first on the left: it holds one or more
`<webwriter-pairing-item>`. Learners see the left column as authored and the right one shuffled.

**Slots:**
- default: The `<webwriter-pairing-item>` children.

**Editing config:** `isolating: true` · `content: webwriter-pairing-item+` · `movable: false` · `resize: none` · `uninsertable: true`

## `WebwriterPairingItem` (`<webwriter-pairing-item>`)

One item of a `<webwriter-pairing>`, inside a `<webwriter-pairing-column>`: a unique `id`, which the task's
`solution` refers to, and one block such as `<p>` or an image.

**Slots:**
- default: One block such as `<p>`.

**Events:** `optionschange`

**Editing config:** `isolating: false` · `resize: none` · `split: self` · `content: (flow \| img \| widget \| widgetinline)` · `uninsertable: true` · `propagateEvents: mousedown, keydown, keypress, keyup, beforeinput, input, compositionstart, compositionupdate, compositionend` · `label: Pairing Item`

## `WebwriterCategorize` (`<webwriter-categorize>`)

A sorting task: learners drag answers into named groups. After the prompt, author one
`<webwriter-grid-item id="…">` per group heading, then one `<webwriter-categorize-item id="…">` per answer. Answers
not in `solution` are distractors.

| Name (Attribute Name) | Type | Description | Default |
| :-- | :-- | :-- | :-- |
| `gradingMethod` (`grading-method`) | `"partial" \| "pass-fail" \| "self-assess" \| "ungraded"` | `partial`: credit per answer placed in exactly its correct groups; `pass-fail`: every answer correct. | `"partial"` |
| `categories` | `string[]` | JSON array of the group heading IDs in display order, such as `["g-mammals","g-birds"]`. | `[]` |
| `solution` | `Record<string, string[]>` | JSON object from group ID to its answer IDs, such as `{"g-mammals":["a-cat","a-whale"],"g-birds":["a-owl"]}`. | `{}` |
| `multiGroup` (`multi-group`) | `boolean` | Lets an answer belong to several groups: list it under each of them in `solution`; learners can place it in each. | `false` |

**Shared attributes:** `label`, `points`, `hide-scoring`, `rubric` (see Shared attributes).

**Legacy attributes:** `feedback` (read in old documents; do not use them).

**Signals:**
- `score` (number): Share of the points reached, 0 to 1; 0 until submitted and when ungraded.
- `complete` (boolean): Whether the task was submitted.

**Properties:**
- `signals`: The published signals that `static signals` declares.

**Slots:**
- default: The group headings, then the answers.
- `prompt`: Required: one `<p>` with the question or instruction.
- `hint`: Optional `<webwriter-quiz-hint>` as the first child.
- `feedback`: Optional `<webwriter-quiz-feedback>` as the last child.

**Events:** `optionschange`

**CSS parts:**
- `card`: The card that holds the task.
- `title`: The generated task label ("#1").
- `prompt`: The prompt of the task.
- `answer`: The area with the answer controls.
- `result`: The correctness and points shown after submitting.
- `feedback`: The author's feedback in a popover.

**Methods:** `checkValidity()`, `reset()`, `checkAnswer(detailedFeedback)`

**Editing config:** `isolating: true` · `split: line` · `content: webwriter-quiz-hint? p webwriter-grid-item+ webwriter-categorize-item+ webwriter-quiz-feedback?` · `resize: inline` · `uninsertable: true` · `label: Groups`

## `WebwriterCategorizeItem` (`<webwriter-categorize-item>`)

One answer of a `<webwriter-categorize>` that learners sort into a group: a direct child after the group headings,
with a unique `id` and one block such as `<p>`.

**Shared attributes:** `placeholder` (see Shared attributes).

**Slots:**
- default: One block such as `<p>`.

**Events:** `optionschange`

**Editing config:** `isolating: false` · `split: self` · `content: (flow \| img \| widget \| widgetinline)` · `resize: none` · `uninsertable: true` · `label: Group item`

## `WebwriterNumeric` (`<webwriter-numeric>`)

A number task: learners type a number (`mode="input"`, the default), set a slider (`slider`), or enter a date
or time (`datetime`). Put the correct number in `solution`, or the date or time in `datetime-solution`;
`tolerance` and `partial-range` give credit for nearby numbers. It needs only the prompt as content.

| Name (Attribute Name) | Type | Description | Default |
| :-- | :-- | :-- | :-- |
| `mode` | `"input" \| "slider" \| "datetime"` | `input`: a number field; `slider`: a slider from `min` to `max` by `step`, for estimates; `datetime`: a date or time field (`datetime-type`) checked against `datetime-solution`. | `"input"` |
| `gradingMethod` (`grading-method`) | `"exact" \| "ungraded" \| "self-assess"` | `exact`: full points within `tolerance` and falling credit within `partial-range`; in `datetime` mode, an exact match. | `"exact"` |
| `solution` | `number` | The correct number in `input` and `slider` mode, such as `42` or `-3.5`. | `0` |
| `dateTimeType` (`datetime-type`) | `"date" \| "time" \| "datetime-local" \| ""` | The field of `datetime` mode: `date`, `time` or `datetime-local`. Without it, the type follows `datetime-solution`, or is `date`. | `""` |
| `dateTimeSolution` (`datetime-solution`) | `string` | The correct answer in `datetime` mode, in HTML form: `2026-12-12`, `09:30` or `2026-12-12T09:30`. | `""` |
| `tolerance` | `number` | Full points for answers within this distance of `solution`; a percentage of it with `tolerance-mode="relative"`. | `0` |
| `toleranceMode` (`tolerance-mode`) | `"absolute" \| "relative"` | How `tolerance` and `partial-range` are read: `absolute` in the units of the answer, `relative` as percentages of `solution`. | `"absolute"` |
| `partialRange` (`partial-range`) | `number` | Extra distance beyond `tolerance` over which the credit falls linearly from full to 0. | `0` |
| `unit` | `string` | Unit shown beside the field or slider value, such as `m/s` or `%`. Learners enter only the number. | `""` |
| `min` | `number` | Lowest slider value in `slider` mode. | `0` |
| `max` | `number` | Highest slider value in `slider` mode. | `100` |
| `step` | `number` | Step between slider values in `slider` mode. | `1` |

**Shared attributes:** `label`, `points`, `hide-scoring`, `rubric` (see Shared attributes).

**Legacy attributes:** `feedback` (read in old documents; do not use them).

**Signals:**
- `score` (number): Share of the points reached, 0 to 1; 0 until submitted and when ungraded.
- `complete` (boolean): Whether the task was submitted.

**Properties:**
- `signals`: The published signals that `static signals` declares.

**Slots:**
- `prompt`: Required: one `<p>` with the question or instruction.
- `hint`: Optional `<webwriter-quiz-hint>` as the first child.
- `feedback`: Optional `<webwriter-quiz-feedback>` as the last child.

**Events:** `optionschange`

**CSS parts:**
- `card`: The card that holds the task.
- `title`: The generated task label ("#1").
- `prompt`: The prompt of the task.
- `answer`: The area with the answer controls.
- `result`: The correctness and points shown after submitting.
- `feedback`: The author's feedback in a popover.

**Methods:** `checkValidity()`, `reset()`, `checkAnswer(detailedFeedback)`

**Editing config:** `isolating: true` · `split: line` · `content: webwriter-quiz-hint? p webwriter-quiz-feedback?` · `resize: inline` · `uninsertable: true` · `label: Number`

## `WebwriterImage` (`<webwriter-image>`)

An image task on one `<picture><img src="…" alt="…"></picture>` child after the prompt: learners click hidden
regions (hotspots) or drag labels onto numbered pins, listed in `markers`. A hotspot's `label` names it in
feedback, and clicks that hit no hotspot count against the learner. A pin takes its `label` text; pins with the
same text are interchangeable. Hotspots and pins can be mixed.

| Name (Attribute Name) | Type | Description | Default |
| :-- | :-- | :-- | :-- |
| `gradingMethod` (`grading-method`) | `"partial" \| "pass-fail" \| "self-assess" \| "ungraded"` | `partial`: credit per hotspot found, pin labelled or piece placed right (wrong hotspot clicks subtract); `pass-fail`: everything right, no wrong clicks. | `"partial"` |
| `markers` | `ImageMarker[]` | JSON array of targets, such as `[{"id":"m1","x":30,"y":40,"r":8,"label":"Heart"}]`: centre `x`/`y` and radius `r` in % of the image. `"kind":"label"` makes a pin; `"shape":"rectangle"` with `width` and `height` in % a rectangle; image placements add `pieceId`. | `[]` |

**Shared attributes:** `label`, `points`, `hide-scoring`, `rubric` (see Shared attributes).

**Legacy attributes:** `src`, `alt`, `feedback` (read in old documents; do not use them).

**Signals:**
- `score` (number): Share of the points reached, 0 to 1; 0 until submitted and when ungraded.
- `complete` (boolean): Whether the task was submitted.

**Properties:**
- `signals`: The published signals that `static signals` declares.

**Slots:**
- default: The `<picture>` (or `<img>`).
- `prompt`: Required: one `<p>` with the question or instruction.
- `hint`: Optional `<webwriter-quiz-hint>` as the first child.
- `feedback`: Optional `<webwriter-quiz-feedback>` as the last child.

**Events:** `optionschange`

**CSS parts:**
- `card`: The card that holds the task.
- `title`: The generated task label ("#1").
- `prompt`: The prompt of the task.
- `answer`: The area with the answer controls.
- `result`: The correctness and points shown after submitting.
- `feedback`: The author's feedback in a popover.

**Methods:** `checkValidity()`, `reset()`, `checkAnswer(detailedFeedback)`

**Editing config:** `isolating: true` · `split: line` · `content: webwriter-quiz-hint? p (img \| picture) webwriter-quiz-feedback?` · `resize: inline` · `uninsertable: true` · `label: Image Hotspots`

## `WebwriterImagePlacements` (`<webwriter-image-placements>`)

A drag-and-drop task on a picture: after the prompt, a `<picture>` child, then one
`<webwriter-image-placement-item id="…">` per piece. Each drop zone in `markers` holds the `pieceId` of a different
piece, such as `{"id":"z1","x":25,"y":30,"shape":"rectangle","width":20,"height":12,"pieceId":"p1"}`. Pieces
without a zone are distractors. If a zone has no `pieceId`, or two zones share one, the task gives no score.

| Name (Attribute Name) | Type | Description | Default |
| :-- | :-- | :-- | :-- |
| `gradingMethod` (`grading-method`) | `"partial" \| "pass-fail" \| "self-assess" \| "ungraded"` | `partial`: credit per hotspot found, pin labelled or piece placed right (wrong hotspot clicks subtract); `pass-fail`: everything right, no wrong clicks. | `"partial"` |
| `markers` | `ImageMarker[]` | JSON array of targets, such as `[{"id":"m1","x":30,"y":40,"r":8,"label":"Heart"}]`: centre `x`/`y` and radius `r` in % of the image. `"kind":"label"` makes a pin; `"shape":"rectangle"` with `width` and `height` in % a rectangle; image placements add `pieceId`. | `[]` |

**Shared attributes:** `label`, `points`, `hide-scoring`, `rubric` (see Shared attributes).

**Legacy attributes:** `src`, `alt`, `feedback` (read in old documents; do not use them).

**Signals:**
- `score` (number): Share of the points reached, 0 to 1; 0 until submitted and when ungraded.
- `complete` (boolean): Whether the task was submitted.

**Properties:**
- `signals`: The published signals that `static signals` declares.

**Slots:**
- default: The `<picture>`, then the `<webwriter-image-placement-item>` pieces.
- `prompt`: Required: one `<p>` with the question or instruction.
- `hint`: Optional `<webwriter-quiz-hint>` as the first child.
- `feedback`: Optional `<webwriter-quiz-feedback>` as the last child.

**Events:** `optionschange`

**CSS parts:**
- `card`: The card that holds the task.
- `title`: The generated task label ("#1").
- `prompt`: The prompt of the task.
- `answer`: The area with the answer controls.
- `result`: The correctness and points shown after submitting.
- `feedback`: The author's feedback in a popover.

**Methods:** `checkValidity()`, `checkAnswer(detailedFeedback)`, `showScore(score, submitted)`, `reset()`

**Editing config:** `isolating: true` · `split: line` · `content: webwriter-quiz-hint? p picture webwriter-image-placement-item+ webwriter-quiz-feedback?` · `resize: inline` · `uninsertable: true` · `label: Image Placements`

## `WebwriterImagePlacementItem` (`<webwriter-image-placement-item>`)

One piece of a `<webwriter-image-placements>` that learners drag onto a zone: a direct child after the `<picture>`,
with a unique `id` (a zone's `pieceId`) and a short `<p>` or a `<picture>`.

**Shared attributes:** `placeholder` (see Shared attributes).

**Slots:**
- default: A short `<p>` or a `<picture>`.

**Events:** `optionschange`

**Editing config:** `isolating: false` · `split: self` · `content: (flow \| img \| widget \| widgetinline)` · `resize: none` · `uninsertable: true` · `label: Placement Item`

## `WebwriterDrawing` (`<webwriter-drawing>`)

A sketching task: learners draw with pens, shapes and colours on a canvas, optionally over a
`<picture slot="background">` to annotate. Drawings are never checked automatically: use
`grading-method="completion"`, `"self-assess"` with a `rubric`, or leave it ungraded (the default).

| Name (Attribute Name) | Type | Description | Default |
| :-- | :-- | :-- | :-- |
| `required` | `boolean` | Learners have to draw at least one stroke or shape before they can submit. | `false` |
| `canvasHeight` (`canvas-height`) | `number` | Canvas height in CSS pixels, at least 120 (default 320), also when a background picture is present. | `DEFAULT_CANVAS_HEIGHT` |
| `solution` | `string` | Optional model drawing as SVG markup, shown after submitting. Usually drawn in the editor. | `""` |
| `gradingMethod` (`grading-method`) | `"ungraded" \| "completion" \| "self-assess"` | `ungraded`: no score; `completion`: full points for any non-empty drawing; `self-assess`: learners use `rubric`. Other values count as `ungraded`. | `"ungraded"` |

**Shared attributes:** `label`, `points`, `hide-scoring`, `rubric` (see Shared attributes).

**Legacy attributes:** `background-src`, `completion-credit`, `feedback` (read in old documents; do not use them).

**Signals:**
- `score` (number): Share of the points reached, 0 to 1; 0 until submitted and when ungraded.
- `complete` (boolean): Whether the task was submitted.

**Properties:**
- `signals`: The published signals that `static signals` declares.

**Slots:**
- `background`: Optional `<picture>` that learners draw on, such as a map or diagram.
- `prompt`: Required: one `<p>` with the question or instruction.
- `hint`: Optional `<webwriter-quiz-hint>` as the first child.
- `feedback`: Optional `<webwriter-quiz-feedback>` as the last child.

**Events:** `optionschange`

**CSS parts:**
- `card`: The card that holds the task.
- `title`: The generated task label ("#1").
- `prompt`: The prompt of the task.
- `answer`: The area with the answer controls.
- `result`: The correctness and points shown after submitting.
- `feedback`: The author's feedback in a popover.

**Methods:** `checkAnswer()`, `checkValidity()`, `reset()`, `showScore(score, submitted)`

**Editing config:** `isolating: true` · `split: line` · `content: webwriter-quiz-hint? p picture? webwriter-quiz-feedback?` · `resize: inline` · `uninsertable: true` · `label: Sketch`

## `WebwriterGridItem` (`<webwriter-grid-item>`)

A labelled block identified by its `id`: a group heading of `<webwriter-categorize>` (in `categories`), or a header
or cell of a `<webwriter-gap grid>` (in `columns`, `rows` and `cells`), with one block such as `<p>`. A gap cell's
text is its answer; separate alternatives with `|`.

**Shared attributes:** `placeholder` (see Shared attributes).

**Slots:**
- default: One block such as `<p>`.

**Events:** `optionschange`

**Editing config:** `isolating: true` · `split: line` · `content: (flow \| img \| widget \| widgetinline)` · `uninsertable: true` · `propagateEvents: mousedown, keydown, keypress, keyup, beforeinput, input, compositionstart, compositionupdate, compositionend` · `label: Grid Item`

## `WebwriterQuizResults` (`<webwriter-quiz-results>`)

The results card that turns tasks into one quiz: learners submit, see their total score and reset all tasks here,
instead of checking each task on its own. Place it after the tasks it grades. A task belongs to the first results
card after it, and tasks after the last card belong to that one, so one card anywhere grades all tasks, and several
cards divide a document into several quizzes. In the editor, it imports and exports Moodle GIFT files.

| Name (Attribute Name) | Type | Description | Default |
| :-- | :-- | :-- | :-- |
| `detailedFeedback` (`detailed-feedback`) | `boolean` | Shows learners per-answer feedback and the solutions after submitting the quiz. A task checked on its own always shows them. | `false` |
| `confirmSubmit` (`confirm-submit`) | `boolean` | Whether learners have to confirm a dialog before submitting. | `false` |
| `confirmReset` (`confirm-reset`) | `boolean` | Whether learners have to confirm a dialog before resetting. | `false` |
| `hideTaskTitle` (`hide-task-title`) | `boolean` | Hides the label (such as `#1`) in the header of each task of this quiz. | `false` |
| `hidePoints` (`hide-points`) | `boolean` | Hides the points of each task of this quiz and the total score with its percentage; learners still see how many tasks they got right. | `false` |

**Signals:**
- `score` (number): Share of the quiz's points reached, 0 to 1; 0 until submitted.
- `complete` (boolean): Whether the quiz was submitted.

**Properties:**
- `signals`: The published signals that `static signals` declares.

**Slots:**
- `feedback`: Optional `<webwriter-quiz-feedback>` on the whole quiz, shown after submitting.

**Events:** `optionschange`

**CSS parts:**
- `final`: The card with the submit and reset buttons.
- `result`: The total score with its progress bar, shown after submitting.
- `feedback`: The feedback on the whole quiz, shown in a popover after submitting.

**Editing config:** `content: webwriter-quiz-feedback?` · `resize: inline` · `importFormats: .gift` · `exportFormats: .gift` · `label: Task Results`

## Shared attributes
Shared by `<webwriter-choice>`, `<webwriter-order>`, `<webwriter-speech>`, `<webwriter-text>`, `<webwriter-dictation>`, `<webwriter-mark>`, `<webwriter-gap>`, `<webwriter-pairing>`, `<webwriter-categorize>`, `<webwriter-numeric>`, `<webwriter-image>`, `<webwriter-image-placements>`, `<webwriter-drawing>`:

| Name (Attribute Name) | Type | Description | Default |
| :-- | :-- | :-- | :-- |
| `label` | `string` | The label of the task in its top row, such as `Exercise 3`. Without it, the label is the task’s position in its group (`#1`, `#2`, ...). | `""` |
| `points` | `number` | The maximum score for this task, a number above 0. Partial credit is a share of it. | `1` |
| `hideScoring` (`hide-scoring`) | `boolean` | Hides the points of this task in its header and result; learners still see whether the answer is correct. | `false` |
| `rubric` | `string` | Self-check criteria for `grading-method="self-assess"`, one per line (a newline character inside the attribute value). After submitting, learners tick the criteria they met; the score is the share ticked. | `""` |

Shared by `<webwriter-choice-column>`, `<webwriter-choice-row>`, `<webwriter-categorize-item>`, `<webwriter-image-placement-item>`, `<webwriter-grid-item>`:

| Name (Attribute Name) | Type | Description | Default |
| :-- | :-- | :-- | :-- |
| `placeholder` | `string` | Placeholder text for an empty item in edit mode. Rarely needed. | `""` |

Shared by `<webwriter-text>`, `<webwriter-dictation>`, `<webwriter-gap>`:

| Name (Attribute Name) | Type | Description | Default |
| :-- | :-- | :-- | :-- |
| `ignoreCase` (`ignore-case`) | `boolean` | Ignores capitalization when comparing typed answers. | `false` |

## Legacy elements
Kept so that existing documents still work; do not use them in new content.

- `<webwriter-true-false>`: Legacy true/false element kept for backwards compatibility with existing documents. New true/false tasks use `<webwriter-choice mode="true-false">`. Use `<webwriter-choice mode="true-false">`.

## Examples
Markup from the package's snippets: the most complete example of each widget variant, and one from each snippet. `…` marks a data URL shortened to its media type. Copy the structure and attribute encoding, then replace the content.

<details>
<summary>About WebWriter quiz: <code>&lt;webwriter-choice mode="multiple"&gt;</code></summary>

```html
<webwriter-choice mode="multiple" grading-method="partial" points="2" solution="{&quot;aw-text&quot;:true,&quot;aw-images&quot;:true,&quot;aw-widgets&quot;:true}">
	<p slot="prompt">What can a WebWriter document contain?</p>
	<webwriter-choice-item id="aw-text"><p>Headings and paragraphs</p></webwriter-choice-item>
	<webwriter-choice-item id="aw-images"><p>Images</p></webwriter-choice-item>
	<webwriter-choice-item id="aw-install"><p>Programs that readers have to install</p></webwriter-choice-item>
	<webwriter-choice-item id="aw-widgets"><p>Interactive widgets</p></webwriter-choice-item>
</webwriter-choice>
```

</details>

<details>
<summary>About WebWriter quiz: <code>&lt;webwriter-choice mode="true-false"&gt;</code></summary>

```html
<webwriter-choice mode="true-false" solution="{&quot;false&quot;:true}">
	<webwriter-quiz-hint slot="hint"><p>Think about who writes a quiz and who answers it.</p></webwriter-quiz-hint>
	<p slot="prompt">Readers can change the tasks of a quiz while they answer it.</p>
	<webwriter-choice-item><p></p></webwriter-choice-item>
	<webwriter-choice-item><p></p></webwriter-choice-item>
	<webwriter-quiz-feedback slot="feedback"><p>Authors write the tasks and set the correct answers. Readers answer the tasks, but can't change them.</p></webwriter-quiz-feedback>
</webwriter-choice>
```

</details>

<details>
<summary>About WebWriter quiz: <code>&lt;webwriter-mark&gt;</code></summary>

```html
<webwriter-mark grading-method="partial" solution="[2,3,5]">
	<webwriter-quiz-hint slot="hint"><p>Look for the things an author puts on a page.</p></webwriter-quiz-hint>
	<p slot="prompt">Mark the three kinds of content in this sentence.</p>
	<p>Authors arrange headings, images and widgets on the page.</p>
</webwriter-mark>
```

</details>

<details>
<summary>Text: <code>&lt;webwriter-text&gt;</code></summary>

```html
<webwriter-text ignore-case="">
	<p slot="prompt"></p>
</webwriter-text>
```

</details>

<details>
<summary>About WebWriter quiz: <code>&lt;webwriter-text&gt;</code></summary>

```html
<webwriter-text rows="4" grading-method="self-assess" show-word-count="" solution="WebWriter keeps content and widgets in standard HTML so documents remain portable, inspectable, and editable anywhere." rubric="Explains how HTML preserves authored content
Mentions portability or browser compatibility">
	<p slot="prompt">Why does WebWriter store documents and widgets as standard HTML?</p>
</webwriter-text>
```

</details>

<details>
<summary>Number: <code>&lt;webwriter-numeric&gt;</code></summary>

```html
<webwriter-numeric>
	<p slot="prompt"></p>
</webwriter-numeric>
```

</details>

<details>
<summary>About WebWriter quiz: <code>&lt;webwriter-gap&gt;</code></summary>

```html
<webwriter-gap ignore-case="" points="2">
	<p slot="prompt">Pick the first answer from the dropdown and type the second.</p>
	<p>Authors configure a widget in <webwriter-gap-item choices="[&quot;read&quot;,&quot;print&quot;]">edit</webwriter-gap-item> mode. The person who starts a live session and lets participants join is its <webwriter-gap-item>host</webwriter-gap-item>.</p>
</webwriter-gap>
```

</details>

<details>
<summary>Dictation: <code>&lt;webwriter-dictation&gt;</code></summary>

```html
<webwriter-dictation>
	<p slot="prompt"></p>
	<audio controls="" preload="none"></audio>
</webwriter-dictation>
```

</details>

<details>
<summary>About WebWriter quiz: <code>&lt;webwriter-order&gt;</code></summary>

```html
<webwriter-order points="2" grading-method="partial-position" solution="[&quot;aw-o-insert&quot;,&quot;aw-o-write&quot;,&quot;aw-o-set&quot;,&quot;aw-o-try&quot;]">
	<p slot="prompt">Put the steps for adding a quiz to a document in order, first step first.</p>
	<webwriter-order-item id="aw-o-insert"><p>Insert a quiz into the document</p></webwriter-order-item>
	<webwriter-order-item id="aw-o-write"><p>Write the tasks</p></webwriter-order-item>
	<webwriter-order-item id="aw-o-set"><p>Set the correct answers</p></webwriter-order-item>
	<webwriter-order-item id="aw-o-try"><p>Try the quiz as a reader</p></webwriter-order-item>
</webwriter-order>
```

</details>

<details>
<summary>About WebWriter quiz: <code>&lt;webwriter-pairing&gt;</code></summary>

```html
<webwriter-pairing points="2" solution="[[&quot;aw-m-theme&quot;,&quot;aw-m-fonts&quot;],[&quot;aw-m-snippet&quot;,&quot;aw-m-content&quot;],[&quot;aw-m-session&quot;,&quot;aw-m-host&quot;],[&quot;aw-m-widget&quot;,&quot;aw-m-activity&quot;]]">
	<p slot="prompt">Match each concept with what it does.</p>
	<webwriter-pairing-column>
		<webwriter-pairing-item id="aw-m-theme"><p>Theme</p></webwriter-pairing-item>
		<webwriter-pairing-item id="aw-m-snippet"><p>Snippet</p></webwriter-pairing-item>
		<webwriter-pairing-item id="aw-m-session"><p>Live session</p></webwriter-pairing-item>
		<webwriter-pairing-item id="aw-m-widget"><p>Widget</p></webwriter-pairing-item>
	</webwriter-pairing-column>
	<webwriter-pairing-column>
		<webwriter-pairing-item id="aw-m-host"><p>Connects a host with participants</p></webwriter-pairing-item>
		<webwriter-pairing-item id="aw-m-activity"><p>Adds an activity or a visualization</p></webwriter-pairing-item>
		<webwriter-pairing-item id="aw-m-fonts"><p>Sets fonts and colors</p></webwriter-pairing-item>
		<webwriter-pairing-item id="aw-m-content"><p>Inserts prepared content</p></webwriter-pairing-item>
	</webwriter-pairing-column>
	<webwriter-quiz-feedback slot="feedback"><p>Themes and snippets help authors, widgets add interaction, and live sessions let participants use a document together.</p></webwriter-quiz-feedback>
</webwriter-pairing>
```

</details>

<details>
<summary>Groups: <code>&lt;webwriter-categorize&gt;</code></summary>

```html
<webwriter-categorize categories="[&quot;c1&quot;]" solution="{&quot;c1&quot;:[&quot;k1&quot;]}">
	<p slot="prompt"></p>
	<webwriter-grid-item id="c1"><p></p></webwriter-grid-item>
	<webwriter-categorize-item id="k1"><p></p></webwriter-categorize-item>
</webwriter-categorize>
```

</details>

<details>
<summary>About WebWriter quiz: <code>&lt;webwriter-categorize&gt;</code></summary>

```html
<webwriter-categorize categories="[&quot;aw-c-doc&quot;,&quot;aw-c-quiz&quot;]" solution="{&quot;aw-c-doc&quot;:[&quot;aw-c-text&quot;,&quot;aw-c-themes&quot;],&quot;aw-c-quiz&quot;:[&quot;aw-c-check&quot;,&quot;aw-c-hints&quot;]}">
	<p slot="prompt">Categorize each item into authoring structure vs. learner interaction.</p>
	<webwriter-grid-item id="aw-c-doc"><p>Document Structure</p></webwriter-grid-item>
	<webwriter-grid-item id="aw-c-quiz"><p>Quiz Interaction</p></webwriter-grid-item>
	<webwriter-categorize-item id="aw-c-text"><p>Headings &amp; paragraphs</p></webwriter-categorize-item>
	<webwriter-categorize-item id="aw-c-themes"><p>Snippets &amp; themes</p></webwriter-categorize-item>
	<webwriter-categorize-item id="aw-c-check"><p>Checking answers</p></webwriter-categorize-item>
	<webwriter-categorize-item id="aw-c-hints"><p>Opening hints</p></webwriter-categorize-item>
</webwriter-categorize>
```

</details>

<details>
<summary>About WebWriter quiz: <code>&lt;webwriter-speech&gt;</code></summary>

```html
<webwriter-speech grading-method="ungraded">
	<p slot="prompt">In one or two sentences, say what you would like to build with WebWriter.</p>
	<webwriter-quiz-feedback slot="feedback"><p>Listen to your recording. Did you name the kind of document and a widget it would use?</p></webwriter-quiz-feedback>
</webwriter-speech>
```

</details>

<details>
<summary>About WebWriter quiz: <code>&lt;webwriter-image&gt;</code></summary>

```html
<webwriter-image markers="[{&quot;id&quot;:&quot;aw-switch&quot;,&quot;x&quot;:83.5,&quot;y&quot;:10,&quot;r&quot;:14,&quot;label&quot;:&quot;Type Switch&quot;}]">
	<p slot="prompt">Click the button in the quiz header that changes the task type.</p>
	<picture><img src="data:image/png;base64,…" alt="Quiz card diagram"></picture>
</webwriter-image>
```

</details>

<details>
<summary>Image Placements: <code>&lt;webwriter-image-placements&gt;</code></summary>

```html
<webwriter-image-placements>
	<p slot="prompt"></p>
	<picture><img></picture>
	<webwriter-image-placement-item><p></p></webwriter-image-placement-item>
</webwriter-image-placements>
```

</details>

<details>
<summary>About WebWriter quiz: <code>&lt;webwriter-drawing&gt;</code></summary>

```html
<webwriter-drawing>
	<p slot="prompt">Drawing: Sketch a wireframe for a quiz card idea on the canvas below.</p>
	<picture slot="background"><img src="data:image/png;base64,…" alt="Wireframe sketch background"></picture>
</webwriter-drawing>
```

</details>

<details>
<summary>About WebWriter quiz: <code>&lt;webwriter-choice mode="single"&gt;</code></summary>

```html
<webwriter-choice mode="single" solution="{&quot;aw-theme&quot;:true}">
	<p slot="prompt">What gives a WebWriter document a consistent look, such as its fonts and colors?</p>
	<webwriter-choice-item id="aw-theme"><p>A theme</p></webwriter-choice-item>
	<webwriter-choice-item id="aw-snippet"><p>A snippet</p></webwriter-choice-item>
	<webwriter-choice-item id="aw-session"><p>A live session</p></webwriter-choice-item>
	<webwriter-quiz-feedback slot="feedback"><p>A theme changes the presentation, and the content stays the same.</p></webwriter-quiz-feedback>
</webwriter-choice>
```

</details>

<details>
<summary>About WebWriter quiz: <code>&lt;webwriter-choice mode="single" grid&gt;</code></summary>

```html
<webwriter-choice grid="" mode="single" grading-method="partial" solution="{&quot;aw-r-insert&quot;:[&quot;aw-r-author&quot;],&quot;aw-r-open&quot;:[&quot;aw-r-reader&quot;]}">
	<p slot="prompt">Decide whether each task belongs to authoring or reading a WebWriter document.</p>
	<webwriter-choice-column id="aw-r-author"><p>Authoring</p></webwriter-choice-column>
	<webwriter-choice-column id="aw-r-reader"><p>Reading</p></webwriter-choice-column>
	<webwriter-choice-row id="aw-r-insert"><p>Insert and configure interactive widgets</p></webwriter-choice-row>
	<webwriter-choice-row id="aw-r-open"><p>Open the exported page in a browser and check answers</p></webwriter-choice-row>
</webwriter-choice>
```

</details>

<details>
<summary>About WebWriter quiz: <code>&lt;webwriter-choice mode="multiple" grid&gt;</code></summary>

```html
<webwriter-choice grid="" mode="multiple" grading-method="partial" solution="{&quot;aw-f-quiz&quot;:[&quot;aw-f-html&quot;,&quot;aw-f-live&quot;],&quot;aw-f-para&quot;:[&quot;aw-f-html&quot;]}">
	<p slot="prompt">Which features apply to each WebWriter element?</p>
	<webwriter-choice-column id="aw-f-html"><p>Saved as HTML</p></webwriter-choice-column>
	<webwriter-choice-column id="aw-f-live"><p>Interactive in read mode</p></webwriter-choice-column>
	<webwriter-choice-row id="aw-f-quiz"><p>Quiz widget</p></webwriter-choice-row>
	<webwriter-choice-row id="aw-f-para"><p>Paragraph</p></webwriter-choice-row>
</webwriter-choice>
```

</details>

<details>
<summary>About WebWriter quiz: <code>&lt;webwriter-gap mode="drag-and-drop"&gt;</code></summary>

```html
<webwriter-gap mode="drag-and-drop" points="2">
	<p slot="prompt">Drag each term into the right blank.</p>
	<p>A <webwriter-gap-item>theme</webwriter-gap-item> styles the page, while a <webwriter-gap-item>snippet</webwriter-gap-item> inserts prepared content.</p>
</webwriter-gap>
```

</details>

<details>
<summary>About WebWriter quiz: <code>&lt;webwriter-gap mode="dropdown"&gt;</code></summary>

```html
<webwriter-gap mode="dropdown" points="3">
	<p slot="prompt">Choose the right term from each dropdown.</p>
	<p>A WebWriter document is a web page saved as <webwriter-gap-item>HTML</webwriter-gap-item>, widgets keep their content in the live <webwriter-gap-item>DOM</webwriter-gap-item>, and quizzes can go to Moodle as <webwriter-gap-item>GIFT</webwriter-gap-item> files.</p>
</webwriter-gap>
```

</details>

<details>
<summary>About WebWriter quiz: <code>&lt;webwriter-gap grid&gt;</code></summary>

```html
<webwriter-gap grid="" ignore-case="" columns="[&quot;aw-t-mode&quot;,&quot;aw-t-action&quot;]" rows="[&quot;aw-t-author&quot;,&quot;aw-t-learner&quot;]" cells="[[&quot;aw-t-1&quot;,&quot;aw-t-2&quot;],[&quot;aw-t-3&quot;,&quot;aw-t-4&quot;]]" gaps="[&quot;aw-t-2&quot;,&quot;aw-t-4&quot;]">
	<p slot="prompt">Complete the mode table.</p>
	<webwriter-grid-item id="aw-t-mode"><p>Mode</p></webwriter-grid-item>
	<webwriter-grid-item id="aw-t-action"><p>Primary action</p></webwriter-grid-item>
	<webwriter-grid-item id="aw-t-author"><p>Authoring</p></webwriter-grid-item>
	<webwriter-grid-item id="aw-t-learner"><p>Learner</p></webwriter-grid-item>
	<webwriter-grid-item id="aw-t-1"><p>contenteditable</p></webwriter-grid-item>
	<webwriter-grid-item id="aw-t-2"><p>edit</p></webwriter-grid-item>
	<webwriter-grid-item id="aw-t-3"><p>read-only</p></webwriter-grid-item>
	<webwriter-grid-item id="aw-t-4"><p>answer</p></webwriter-grid-item>
</webwriter-gap>
```

</details>

<details>
<summary>About WebWriter quiz: <code>&lt;webwriter-numeric mode="input"&gt;</code></summary>

```html
<webwriter-numeric mode="input" solution="100" tolerance="0" unit="%">
	<p slot="prompt">How much of a WebWriter document is saved in standard web HTML (0–100)?</p>
</webwriter-numeric>
```

</details>

<details>
<summary>About WebWriter quiz: <code>&lt;webwriter-numeric mode="slider"&gt;</code></summary>

```html
<webwriter-numeric mode="slider" min="1" max="10" step="1" solution="5" tolerance="2" unit="min">
	<p slot="prompt">Estimate about how many minutes it takes to build a short 5-task quiz in WebWriter.</p>
</webwriter-numeric>
```

</details>

<details>
<summary>About WebWriter quiz: <code>&lt;webwriter-numeric mode="datetime"&gt;</code></summary>

```html
<webwriter-numeric mode="datetime" datetime-solution="2026-12-12T09:30">
	<p slot="prompt">A workshop starts on 12 December 2026 at 09:30. Enter its start date and time.</p>
</webwriter-numeric>
```

</details>

<details>
<summary>About WebWriter quiz: <code>&lt;webwriter-quiz-results&gt;</code></summary>

```html
<webwriter-quiz-results detailed-feedback="">
	<webwriter-quiz-feedback slot="feedback"><p>You have now used every task type and subtype. In edit mode, insert your own tasks before this card, and switch a task's type in its card.</p></webwriter-quiz-feedback>
</webwriter-quiz-results>
```

</details>

## Snippets
Examples and templates that WebWriter inserts as they are: Single/Multiple Choice (`@webwriter/tasks/snippets/choice.html`), True/False (`@webwriter/tasks/snippets/true-or-false.html`), Highlights (`@webwriter/tasks/snippets/mark.html`), Text (`@webwriter/tasks/snippets/text.html`), Number (`@webwriter/tasks/snippets/numeric.html`), Gap text (`@webwriter/tasks/snippets/gap.html`), Dictation (`@webwriter/tasks/snippets/dictation.html`), Sequence (`@webwriter/tasks/snippets/order.html`), Pairing (`@webwriter/tasks/snippets/pairing.html`), Groups (`@webwriter/tasks/snippets/categorize.html`), Voice recording (`@webwriter/tasks/snippets/speech.html`), Image Hotspots (`@webwriter/tasks/snippets/image.html`), Image Placements (`@webwriter/tasks/snippets/image-placements.html`), Sketch (`@webwriter/tasks/snippets/drawing.html`), About WebWriter quiz (`@webwriter/tasks/snippets/about-webwriter.html`).

*Attributes configure a widget in HTML; properties, methods and events are its JavaScript API. Signals are values a widget publishes; a widget with an id publishes them as `#id[signal]`, which another widget's effect attribute reads. Editing config describes how [WebWriter](https://webwriter.app) treats the widget.*
<!-- webwriter:reference:end -->

---
*Generated with @webwriter/build@1.16.0*
