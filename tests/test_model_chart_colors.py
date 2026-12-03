"""Regression checks for the brand-aware overview chart palette."""
import shutil
import subprocess
from pathlib import Path

import pytest

NODE = shutil.which("node")
SCRIPT = Path(__file__).resolve().parents[1] / "myccusage_lib/web/static/model-colors.js"


@pytest.mark.skipif(not NODE, reason="Node.js is needed to run the browser palette code")
def test_model_families_and_rank_independent_styles():
    code = r"""
const assert = require('node:assert/strict');
const palette = require(process.argv[1]);
const fs = require('node:fs');
const path = require('node:path');
for (const brand of Object.values(palette.brandInfo)) {
  for (const file of [brand.icon, brand.barIcon].filter(Boolean)) assert(fs.existsSync(path.join(path.dirname(process.argv[1]), file)), file);
}
const cases = {
  'deepseek-v4.1-flash': 'deepseek',
  'google/gemini-3.8-flash': 'google',
  'claude-sonnet-4-6': 'anthropic',
  'openai/gpt-6.1-terra': 'openai',
  'o3-mini': 'openai',
  'gpt4o': 'openai',
  'grok-4.6': 'xai',
  'glm-5.3-flash': 'zhipu',
  'qwen3': 'qwen',
  'qwen-3': 'qwen',
  'hy4 flash': 'tencent',
  'model_placeholder_m26': 'other',
  'unknown': 'other'
};
for (const [name, family] of Object.entries(cases)) assert.equal(palette.familyFor(name).id, family, name);
const names = ['gemini-3.8-flash', 'gemini-3.8-flash-n', 'gemini-4-hydrogen', 'deepseek-v4.1-flash', 'unknown'];
const first = palette.assignStyles(names);
const reordered = palette.assignStyles([...names].reverse());
for (const name of names) assert.deepEqual(first[name], reordered[name], name);
const gemini = names.slice(0, 3).map(n => `${first[n].color}:${first[n].pattern}`);
assert.equal(new Set(gemini).size, gemini.length);
assert.deepEqual(new Set(names.slice(0, 3).map(n => first[n].pattern)), new Set(['solid', 'stripe', 'dot']));
assert.equal(first['gemini-3.8-flash'].gradient.length, 3);
assert.notEqual(first['gemini-3.8-flash'].gradient[0], first['gemini-3.8-flash'].gradient[2]);
assert.equal(palette.brandInfo.google.icon, 'vendor-google.png');
assert(palette.legendBackground(first['gemini-3.8-flash-n']).includes('linear-gradient'));
assert(palette.legendBackground(first['gemini-4-hydrogen']).includes('radial-gradient'));
const stops = [];
const fake = {chart: {ctx: {createLinearGradient: () => ({addColorStop: (...args) => stops.push(args)})}, getDatasetMeta: () => ({data: [{getProps: () => ({x: 40, width: 20})}]})}, datasetIndex: 0, dataIndex: 0};
palette.canvasFill(fake, first['gemini-3.8-flash']);
assert.equal(stops.length, 3);
const many = Array.from({length: 8}, (_, i) => `gemini-test-${i}`);
const variants = Object.values(palette.assignStyles(many));
assert.equal(new Set(variants.map(v => `${v.color}:${v.pattern}`)).size, many.length);
assert(variants.some(v => v.pattern !== 'solid'));
assert.equal(palette.assignStyles(['__proto__'])['__proto__'].family, 'other');
const viewport = {left: 0, right: 300, top: 0, bottom: 250};
assert.equal(palette.iconBox({x: 100, y: 20, base: 47, width: 30}, viewport), null); // too short
assert.equal(palette.iconBox({x: 100, y: 20, base: 100, width: 19}, viewport), null); // too narrow
assert.equal(palette.iconBox({x: 2, y: 20, base: 100, width: 30}, viewport), null); // clipped
assert.equal(palette.iconBox({x: NaN, y: 20, base: 100, width: 30}, viewport), null);
const a = palette.iconBox({x: 100, y: 20, base: 100, width: 30}, viewport);
const b = palette.iconBox({x: 100, y: 100, base: 20, width: 30}, viewport);
assert.deepEqual(a, b); // geometry is invariant to bar orientation
assert.deepEqual(a, {x: 89, y: 49, size: 22});
assert.equal(palette.brandInfo.other.icon, null);

"""
    subprocess.run([NODE, "-e", code, str(SCRIPT)], check=True)
