/* Brand-inspired colours for the overview's model-stacked bars.
 * Unknown names remain neutral: a provider is assigned only on a recognizable model prefix.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.ModelChartColors = api;
})(typeof window !== 'undefined' ? window : null, function () {
  'use strict';

  const families = [
    { id: 'deepseek', match: /(?:^|[/:])deepseek(?:[-_.\/\d]|$)/, colors: ['#4d6bfe', '#6688ed', '#365bc9', '#7b9af4', '#526ed1', '#83a9ec'] },
    { id: 'google', match: /(?:^|[/:])(?:gemini|gemma)(?:[-_.\/\d]|$)/, colors: ['#9775e6', '#ad81d8', '#796fe0', '#b28de9', '#8760c6', '#c294db'] },
    { id: 'anthropic', match: /(?:^|[/:])claude(?:[-_.\/\d]|$)/, colors: ['#d97757', '#c66549', '#e58f6d', '#bd6e55', '#ea9e7a', '#b9563d'] },
    { id: 'openai', match: /(?:^|[/:])(?:gpt|chatgpt|codex|o[134])(?:[-_.\/\d]|$)/, colors: ['#10a37f', '#20b99b', '#188c77', '#55c4a5', '#087b6d', '#60b79a'] },
    { id: 'xai', match: /(?:^|[/:])grok(?:[-_.\/\d]|$)/, colors: ['#aab2c2', '#7d879b', '#c0c7d2', '#8a97a8', '#d0d4dc', '#717c91'] },
    { id: 'zhipu', match: /(?:^|[/:])(?:glm|chatglm)(?:[-_.\/\d]|$)/, colors: ['#7c8294', '#9299ac', '#6d7386', '#aab0bd', '#818899', '#9da3b0'] },
    { id: 'qwen', match: /(?:^|[/:])(?:qwen|qwq)(?:[-_.\/\d]|$)/, colors: ['#b35ce1', '#c679e5', '#9c4ecb', '#d595e8', '#ac76d6', '#8c55b8'] },
    { id: 'tencent', match: /(?:^|[/:])(?:hunyuan|hy[0-9])(?:[-_.\/\s]|$)/, colors: ['#18b7c7', '#37c5cf', '#078c9f', '#73d0d2', '#24a1a9', '#5abdc5'] },
    { id: 'minimax', match: /(?:^|[/:])minimax(?:[-_.\/\d]|$)/, colors: ['#ef525e', '#df465c', '#f87973', '#ca3f58', '#f59485', '#e36b76'] },
    { id: 'xiaomi', match: /(?:^|[/:])mimo(?:[-_.\/\d]|$)/, colors: ['#f0833e', '#e46b25', '#f3a15e', '#cf702e', '#f4b677', '#d88742'] },
    { id: 'meta', match: /(?:^|[/:])llama(?:[-_.\/\d]|$)/, colors: ['#318ed0', '#52a5d5', '#2473ad', '#75b8da', '#4385b8', '#69a7cf'] },
    { id: 'mistral', match: /(?:^|[/:])(?:mistral|mixtral)(?:[-_.\/\d]|$)/, colors: ['#e76554', '#cf5442', '#ee8975', '#bc5a48', '#f0a088', '#d67e67'] },
    { id: 'other', match: null, colors: ['#8794a8', '#a1aabd', '#6f8097', '#b3bdcc', '#79889d', '#99a6b7'] }
  ];
  const patterns = ['solid', 'stripe', 'dot'];
  const other = families[families.length - 1];
  const brandInfo = {
    deepseek: { name: 'DeepSeek', icon: 'agent-dsh.png', barIcon: 'bar-deepseek-white.svg' },
    google: { name: 'Google · Gemini', icon: 'vendor-google.png' },
    anthropic: { name: 'Anthropic · Claude', icon: 'agent-claude.png' },
    openai: { name: 'OpenAI', icon: 'agent-codex.png', barIcon: 'bar-openai-white.svg' },
    xai: { name: 'xAI · Grok', icon: 'agent-grok.png' },
    zhipu: { name: '智谱 · GLM', icon: 'vendor-zhipu.png' },
    qwen: { name: '阿里 · Qwen', icon: 'vendor-qwen.png' },
    tencent: { name: '腾讯 · 混元', icon: 'vendor-tencent.png' },
    minimax: { name: 'MiniMax', icon: 'vendor-minimax.png' },
    xiaomi: { name: '小米 · MiMo', icon: 'vendor-xiaomi.png' },
    meta: { name: 'Meta · Llama', icon: 'vendor-meta.png' },
    mistral: { name: 'Mistral', icon: 'vendor-mistral.png' },
    other: { name: '未分类 / 其他', icon: null }
  };

  // Gemini's sparkle transitions across blue, violet and warm pink. The
  // alternatives remain visibly related but retain different endpoints.
  const geminiGradients = [
    ['#317ded', '#8c6be4', '#e881ad'],
    ['#3676df', '#7658cc', '#d678ba'],
    ['#4d9df5', '#8668eb', '#f09b95'],
    ['#456de0', '#9d77e7', '#df8fbd'],
    ['#328fcf', '#756bdb', '#e394b9'],
    ['#3e74cc', '#a36ddb', '#e7859c']
  ];

  function familyFor(model) {
    const name = String(model || '').toLowerCase().trim();
    return families.find(family => family.match && family.match.test(name)) || other;
  }

  function hashName(name) {
    let hash = 2166136261;
    for (const ch of name.toLowerCase()) {
      hash ^= ch.codePointAt(0);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function blend(hex, target, amount) {
    const from = parseInt(hex.slice(1), 16);
    const to = parseInt(target.slice(1), 16);
    const channel = shift => Math.round(((from >> shift) & 255) * (1 - amount) + ((to >> shift) & 255) * amount);
    return '#' + [channel(16), channel(8), channel(0)].map(v => v.toString(16).padStart(2, '0')).join('');
  }

  function gradientFor(family, slot, color) {
    if (family.id === 'google') return geminiGradients[slot % geminiGradients.length];
    // Retain each brand hue, while giving bars a quiet dimensional highlight.
    return [blend(color, '#17233c', 0.18), color, blend(color, '#ffffff', 0.22)];
  }

  // Sorting makes assignment independent of the ranking by token consumption.
  // Distinct patterns help distinguish neighbouring models within a family.
  function assignStyles(modelNames) {
    const result = Object.create(null);
    const used = new Map();
    [...new Set(modelNames)].sort().forEach(name => {
      const family = familyFor(name);
      const count = family.colors.length * patterns.length;
      const occupied = used.get(family.id) || new Set();
      let slot = hashName(name) % family.colors.length;
      while (occupied.has(slot) && occupied.size < count) slot = (slot + 1) % count;
      const position = occupied.size;
      occupied.add(slot);
      used.set(family.id, occupied);
      const color = family.colors[slot % family.colors.length];
      result[name] = {
        family: family.id,
        color,
        gradient: gradientFor(family, slot, color),
        pattern: patterns[(position + (family.id === 'zhipu' ? 1 : family.id === 'xai' ? 2 : 0)) % patterns.length]
      };
    });
    return result;
  }

  function canvasFill(context, style) {
    const chart = context.chart;
    const bar = chart.getDatasetMeta(context.datasetIndex).data[context.dataIndex];
    const colors = style.gradient || [style.color, style.color, style.color];
    if (!bar) return style.color;
    const { x, width } = bar.getProps(['x', 'width'], true);
    if (!Number.isFinite(x) || !Number.isFinite(width) || width <= 0) return style.color;
    const gradient = chart.ctx.createLinearGradient(x - width / 2, 0, x + width / 2, 0);
    gradient.addColorStop(0, colors[0]);
    gradient.addColorStop(0.5, colors[1]);
    gradient.addColorStop(1, colors[2]);
    return gradient;
  }

  // Only show a mark if it fits fully inside both the segment and viewport.
  // Inputs and output use Chart.js's CSS-pixel coordinates, independent of DPR.
  function iconBox(rect, view) {
    const { x, y, base, width } = rect;
    if (![x, y, base, width, view.left, view.right, view.top, view.bottom].every(Number.isFinite)) return null;
    const top = Math.max(Math.min(y, base), view.top);
    const bottom = Math.min(Math.max(y, base), view.bottom);
    const height = bottom - top;
    if (width < 20 || height < 28) return null;
    const size = Math.floor(Math.min(22, width - 4, height - 8));
    const left = x - size / 2;
    if (size < 16 || left < view.left || left + size > view.right) return null;
    return { x: left, y: top + (height - size) / 2, size };
  }

  function legendBackground(style) {
    const colors = style.gradient || [style.color, style.color, style.color];
    const base = `linear-gradient(90deg, ${colors.join(', ')})`;
    if (style.pattern === 'stripe') return `repeating-linear-gradient(135deg, transparent 0 5px, rgba(255,255,255,.55) 5px 6px, transparent 6px 10px), ${base}`;
    if (style.pattern === 'dot') return `radial-gradient(circle, rgba(255,255,255,.65) 1px, transparent 1.5px), ${base}`;
    return base;
  }

  return { assignStyles, familyFor, brandInfo, canvasFill, legendBackground, iconBox };
});
