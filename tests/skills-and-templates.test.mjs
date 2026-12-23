// The skills, the Claude Code plugin and the n8n templates. Run: cd tests && npm test
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const read = (path) => readFileSync(join(ROOT, path), 'utf8');
const json = (path) => JSON.parse(read(path));

const SKILL = 'week-of-posts/SKILL.md';
const COPIES = ['plugins/hookpost/skills', 'skills', 'grok/hookpost/skills'];

describe('skill: week-of-posts', () => {
  test('every copy is the same file', () => {
    for (const dir of COPIES) assert.equal(read(`${dir}/${SKILL}`), read(`${COPIES[0]}/${SKILL}`), dir);
  });

  test('has the name of its folder and a description Claude accepts', () => {
    const [, name, description] = /^---\nname: (.+)\ndescription: (.+)\n---\n/.exec(read(`${COPIES[0]}/${SKILL}`));
    assert.equal(name, 'week-of-posts');
    assert.ok(description.length <= 1024 && !/[<>]/.test(description));
  });

  test('the Cursor plugin lists it', () => {
    assert.ok(json('.cursor-plugin/plugin.json').skills.includes('./skills/week-of-posts'));
  });
});

describe('Claude Code plugin', () => {
  test('signs in with OAuth: the Claude endpoint, no header, no key to ask for', () => {
    assert.deepEqual(json('plugins/hookpost/.mcp.json'), {
      mcpServers: { hookpost: { type: 'http', url: 'https://hookpost.hookstep.in/mcp-oauth-claude' } },
    });
    assert.equal('userConfig' in json('plugins/hookpost/.claude-plugin/plugin.json'), false);
  });
});

describe('n8n templates', () => {
  const files = readdirSync(join(ROOT, 'n8n-templates')).filter((f) => f.endsWith('.json'));
  test('there are three', () => assert.equal(files.length, 3));
  for (const file of files) {
    test(`${file}: importable, wired, on our API, without a credential`, () => {
      const w = json(`n8n-templates/${file}`);
      const names = new Set(w.nodes.map((n) => n.name));
      assert.equal(names.size, w.nodes.length);
      for (const [from, c] of Object.entries(w.connections)) {
        assert.ok(names.has(from));
        for (const t of c.main.flat()) assert.ok(names.has(t.node), t.node);
      }
      for (const n of w.nodes) {
        assert.equal('credentials' in n, false);
        if (n.type === 'n8n-nodes-base.httpRequest') assert.match(n.parameters.url, /^=?https:\/\/hookpost\.hookstep\.in\/api\/public\/v1\//);
      }
    });
  }
});
