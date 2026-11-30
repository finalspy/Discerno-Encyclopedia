import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { basename } from 'node:path';
import { parseTranslation } from './translation.ts';
import { listOpenIssues, validateDirectory, validateTranslations } from './validate.ts';

function fixture(name: string): string {
  return fileURLToPath(new URL(`../tests/fixtures/${name}`, import.meta.url));
}

function messages(name: string): string[] {
  return validateDirectory(fixture(name)).map((issue) => issue.message);
}

test('accepts valid entries', () => {
  assert.deepEqual(messages('valid'), []);
});

test('accepts a concept entry with the concept sections', () => {
  assert.deepEqual(messages('concept-valid'), []);
});

test('accepts a published authoritarian-drift entry once it records its reviewer', () => {
  assert.deepEqual(messages('drift-published-reviewed'), []);
});

test('accepts a laws-and-adages entry that states its kind of statement', () => {
  assert.deepEqual(messages('law-valid'), []);
});

test('accepts an in-review entry that lists its open issues', () => {
  assert.deepEqual(messages('open-issues-valid'), []);
});

test('lists the open issues of an entry with their slug', () => {
  const listed = listOpenIssues(fixture('open-issues-valid'));
  assert.deepEqual(
    listed.map(({ slug, kind, issue }) => ({ slug, kind, issue })),
    [
      { slug: 'anchoring', kind: 'source-missing', issue: undefined },
      { slug: 'anchoring', kind: 'uncertain', issue: 12 }
    ]
  );
});

test('lists no open issue for an entry that has none', () => {
  assert.deepEqual(listOpenIssues(fixture('valid')), []);
});

const rejected: ReadonlyArray<readonly [string, string]> = [
  ['slug-mismatch', 'must equal the file name "anchoring"'],
  ['missing-section', 'missing section "## How to detect it"'],
  ['published-without-references', "must have required property 'last_reviewed'"],
  ['published-without-references', "must have required property 'references'"],
  ['alias-collision', 'alias "framing" is the slug of another entry'],
  ['related-unknown', 'related "ghost" does not exist'],
  ['related-former-slug', 'related "framing-effect" is a former slug: use "framing"'],
  ['invalid-yaml', 'front matter is not valid YAML'],
  ['link-host-rejected', 'is not an accepted link host'],
  ['doi-invalid', 'must match pattern'],
  ['indicator-missing-response', 'missing section "## How to respond"'],
  ['drift-published-unreviewed', "must have required property 'reviewed_by'"],
  ['open-issues-invalid-kind', 'must be equal to one of the allowed values'],
  ['open-issues-published', 'a published entry must not have open issues (1)'],
  ['title-duplicate', 'title "anchoring" is already used by "anchoring"'],
  ['law-missing-status', 'a laws-and-adages entry must state what kind of statement it is in a paragraph starting with "Status:"']
];

for (const [name, expected] of rejected) {
  test(`rejects ${name}: ${expected}`, () => {
    assert.ok(
      messages(name).some((message) => message.includes(expected)),
      `expected "${expected}" in ${JSON.stringify(messages(name))}`
    );
  });
}

test('checks translations against their source entry', () => {
  const report = validateTranslations(fixture('translations'));
  const messages = report.issues.map((issue) => `${basename(issue.file)}: ${issue.message}`).sort();
  assert.deepEqual(messages, [
    'framing.md: a translation cannot be published before its source',
    'framing.md: missing section "## Comment le détecter"',
    'framing.md: missing section "## Comment s\'en protéger"',
    'framing.md: missing section "## Pourquoi c\'est problématique"',
    'unknown.md: no source entry "unknown.md"',
    'xx: "xx" is not a language of the encyclopedia (scripts/languages.ts)'
  ]);
  assert.deepEqual(
    report.outdated.map((item) => item.slug),
    ['framing']
  );
  assert.equal(report.counts.get('fr'), 3);
});

test('requires the writer of a translation', () => {
  const translation = (by: string): string =>
    `---\nslug: a\nlang: en\ntitle: A\nsummary: S.\nstatus: in-review\ntranslated_from:\n  lang: fr\n  hash: "0123456789abcdef"\n${by}---\n`;
  assert.equal(parseTranslation(translation('  by: translategemma:27b\n')).ok, true);
  const missing = parseTranslation(translation(''));
  assert.equal(missing.ok, false);
  assert.ok(!missing.ok && missing.errors.some((error) => error.includes("'by'")), JSON.stringify(missing));
  assert.equal(parseTranslation(translation('  by: Some Tool\n')).ok, false);
});

test('requires the review date of a published translation', () => {
  const translation = (status: string, review: string): string =>
    `---\nslug: a\nlang: en\ntitle: A\nsummary: S.\nstatus: ${status}\ntranslated_from:\n  lang: fr\n  hash: "0123456789abcdef"\n  by: claude\n${review}---\n`;
  assert.equal(parseTranslation(translation('in-review', '')).ok, true);
  const unreviewed = parseTranslation(translation('published', ''));
  assert.ok(!unreviewed.ok && unreviewed.errors.some((error) => error.includes("'last_reviewed'")), JSON.stringify(unreviewed));
  assert.equal(parseTranslation(translation('published', 'last_reviewed: "2026-11-30"\nreviewed_by: A reader\n')).ok, true);
  assert.equal(parseTranslation(translation('published', 'last_reviewed: "30/11/2026"\n')).ok, false);
});

test('rejects two translations of one language with the same title', () => {
  const messages = validateTranslations(fixture('translations-title-duplicate')).issues.map((issue) => issue.message);
  assert.deepEqual(messages, ['title "Même titre" is already used by "anchoring"']);
});
