import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

test('the R4 shortcut and fallback open the public multilingual Passport posting',()=>{
  const html=readFileSync(new URL('../r4/index.html',import.meta.url),'utf8');
  const role='https://nova.join1616.com/war-planning-lead.html';
  assert.ok(html.includes('http-equiv="refresh" content="0;url='+role+'"'));
  assert.ok(html.includes('<a href="'+role+'">'));
  assert.ok(html.includes('rel="canonical" href="'+role+'"'));
});
