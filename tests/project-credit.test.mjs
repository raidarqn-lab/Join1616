import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const credit = 'A project led and developed by RaidARQN and SunnyHarry';
const pages = [
  'S5bg/index.html',
  'alliance-rules.html',
  'alliances/nvsp/index.html',
  'application.html',
  'guides/index.html',
  'guides/season-5/total-mobilization/index.html',
  'index.html',
  'story.html',
  'turnstile-check.html',
];

test('the project credit stays in the page flow in small type', () => {
  const css = readFileSync(new URL('project-credit.css', root), 'utf8');
  assert.match(css, /font: [^;]*10px/);
  assert.doesNotMatch(css, /position:\s*(fixed|sticky|absolute)/);
});

for (const file of pages) {
  test(file + ' includes the project credit', () => {
    const page = new URL(file, root);
    const html = readFileSync(page, 'utf8');
    const link = html.match(/href="([^"]*project-credit\.css)"/);
    assert.ok(link);
    assert.equal(new URL(link[1], page).href, new URL('project-credit.css', root).href);
    // Each artwork view scrolls independently. Only the active one is visible.
    const views = file === 'S5bg/index.html' ? html.match(/<main\b[\s\S]*?<\/main>/g) : [html];
    assert.equal(views.length, file === 'S5bg/index.html' ? 3 : 1);
    for (const view of views) {
      assert.equal(view.split(credit).length - 1, 1);
      assert.ok(view.includes('translate="no">' + credit + '</small>'));
    }
  });
}
