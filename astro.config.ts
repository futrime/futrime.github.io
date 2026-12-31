import { satteri } from '@astrojs/markdown-satteri';
import { defineConfig } from 'astro/config';
import katex from 'katex';
import { defineHastPlugin, defineMdastPlugin } from 'satteri';

// TeX becomes MathML at build time, so the page needs no script, font or stylesheet for it.
const tex = (value: string, displayMode: boolean) => katex.renderToString(value, { output: 'mathml', displayMode, throwOnError: false, strict: false });
const math = defineMdastPlugin({
  name: 'math',
  math: (node, ctx) => ctx.replaceNode(node, { rawHtml: tex(node.value, true) }),
  inlineMath: (node, ctx) => ctx.replaceNode(node, { rawHtml: tex(node.value, false) }),
});

const links = defineHastPlugin({
  name: 'links-and-images',
  element: {
    filter: ['a', 'img'],
    visit(node, ctx) {
      if (node.tagName === 'img') ctx.setProperty(node, 'loading', 'lazy');
      else if (/^https?:/.test(String(node.properties.href))) {
        ctx.setProperty(node, 'target', '_blank');
        ctx.setProperty(node, 'rel', 'noopener');
      }
    },
  },
});

export default defineConfig({
  site: 'https://zjzh.me',
  trailingSlash: 'always',
  compressHTML: true,
  markdown: {
    processor: satteri({ features: { smartPunctuation: false, math: true }, mdastPlugins: [math], hastPlugins: [links] }),
    shikiConfig: { theme: 'css-variables' }, // colours are in src/styles/blog.css
  },
});
