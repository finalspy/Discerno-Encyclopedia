# Reviewing

Every entry waits for a human review before it is published. This guide is for reviewers: you need a GitHub account and nothing else. No install, no command line. Which entries come first: [REVIEW-ORDER.md](REVIEW-ORDER.md).

Each file is reviewed on its own:

- `entries/<slug>.md` is the **source**, written in French. Its review checks the **content**.
- `entries/<lang>/<slug>.md` is a **translation** of that source (English included). Its review checks the **fidelity** to the source, not the content.

Translations are written with the help of AI (by Claude or by a model run on a local computer: the field `translated_from.by` says which), then the title and summary are checked against the source. They stay `in-review`, with a notice on the site, until a reader of their language has reviewed them.

## Reviewing a source entry (French)

You need to read French and to have access to the cited works (a library, the publisher's page, the DOI).

1. **References.** Each reference exists and matches the actual work: title, authors, year, venue. A DOI or a library record is checked against its title, authors and year, never trusted for its title alone. Wikipedia and classification identifiers are pointers, never proof.
2. **Claims.** Each factual claim is supported by a listed reference. A contested claim has at least two independent sources, and the entry presents the positions without ranking them.
3. **Charter.** The entry follows [CHARTER.md](CHARTER.md): it describes forms, never people or sides; it names no living person (except as the author of a reference) and no active party or movement; its examples are invented and neutral, or historical and documented; each sign passes the swap test (it reads the same applied to any camp); advice stays lawful, non-violent and proportionate.
4. **Clarity.** Each section (how it works, why it is a problem, how to detect it, how to protect oneself; the other sections of concepts and indicators) says what its title says, and the summary matches the body.
5. **Open points.** If you cannot settle a point, it goes to the entry's `open_issues` with a short note.

Entries of the sensitive section (theme `authoritarian-drift`) also need a reviewer qualified in the field (history, political science, psychology, philosophy of science), recorded in `reviewed_by`.

## Reviewing a translation

You need to read the language of the translation fluently, and French or English well enough to compare with the source. The English translation follows the French source; you can compare with either.

1. **Meaning.** Nothing is reversed, added or dropped. Watch quantities and directions: "overestimate" and "underestimate", "more" and "less", "one order of magnitude" and "several", "rarely" and "never".
2. **Description, not advice.** The source describes what people do ("we prefer…"). The translation must not turn it into advice ("it is better to…") or an order.
3. **Terms.** The title, the synonyms and the technical words are the names established in your language (the ones used by textbooks, encyclopedias and researchers), not a word-for-word rendering. Check names of laws and effects in particular.
4. **People and works.** Names of cited authors are spelled as usual in your language; agreements (gender, number) are right; titles of works are left as published or given with their usual translation.
5. **Readability.** The text reads as if written in your language: grammar, register, punctuation, typography (quotation marks, spaces).
6. **Neutrality for your readers.** The examples stay neutral for readers of your language: nothing that, in your country, points at a party, a group or a person.
7. **Structure.** The section titles are those of your language (they are fixed, do not change them), and the Markdown (lists, emphasis, links) is kept.

A content error you notice in the source (a wrong claim, a doubtful reference) is not fixed in the translation alone: report it with the "Error in an entry" issue.

## How to send a review

### Correct the file and open a pull request

1. Open the file on GitHub (`entries/<lang>/<slug>.md` for a translation, `entries/<slug>.md` for a source) and click the pencil icon: GitHub creates a copy (a fork) for you.
2. Edit the text. Leave the block between the two `---` lines as it is, except the title, synonyms and summary.
3. Propose the change. In the pull request, say which entry you reviewed and whether you reviewed **all** of it or only fixed some points. Tick the checklist of the pull request template.
4. A maintainer reviews the pull request, merges it and, when the whole entry was reviewed, sets `status: published` with `last_reviewed` (the date) and, if you ask for it, `reviewed_by` with your public name or handle.

### Or open an issue

If you prefer not to edit files, open an issue with the **Translation review** template (your corrections, as a list) or the **Error in an entry** template. A maintainer applies the corrections.

## After publication

A published entry or translation is corrected in public: the git history is the history of changes. When the source changes, its translations are flagged as outdated on the site until they are updated, and their review is due again.
