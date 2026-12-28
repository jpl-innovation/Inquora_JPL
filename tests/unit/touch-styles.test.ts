import assert from 'node:assert/strict';
import { test } from 'node:test';
// @ts-expect-error -- a plain script of the build, it has no types
import touchStyles from '../../scripts/touch-styles.mjs';

test('what a mouse does a finger does too, and nothing steps back while scrolling', () => {
  const css = '.a{color:red}@media (hover:hover){.b:hover{top:0}.c:has(.d:hover) .d:not(:hover){opacity:.5}}.e:is(:hover,:focus-visible)::after{top:1px}.f:has(.g:is(:hover)) .h:has(i):hover{top:2px}';
  assert.equal(
    touchStyles(css),
    '.a{color:red}@media (hover:hover){.b:hover{top:0}.c:has(.d:hover) .d:not(:hover){opacity:.5}}' +
      '.b:is([data-finger], [data-wake]){top:0}.c:has(.d[data-finger]) .d:not([data-finger]){opacity:.5}' +
      '.e:is(:is(:hover, :is([data-finger], [data-wake])),:focus-visible)::after{top:1px}' +
      '.f:has(.g:is(:is(:hover, [data-finger]))) .h:has(i):is(:hover, :is([data-finger], [data-wake])){top:2px}',
  );
});
