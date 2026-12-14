import assert from 'node:assert/strict';
import test from 'node:test';
import { sanitizeRichText } from './sanitizeHtml.server.js';

test('server rich-text sanitizer removes executable markup and unsafe URLs', () => {
  const result = sanitizeRichText(`
    <script>alert('xss')</script>
    <p class="intro" onclick="alert(1)" style="color:red">Safe copy</p>
    <a href="javascript:alert(1)">Unsafe link</a>
    <img src="javascript:alert(1)" onerror="alert(1)" alt="Example">
  `);

  assert.doesNotMatch(result, /script|onclick|onerror|style=|javascript:/i);
  assert.match(result, /<p class="intro">Safe copy<\/p>/);
});

test('server rich-text sanitizer preserves approved content and hardens links and images', () => {
  const result = sanitizeRichText(`
    <h2>Useful heading</h2>
    <a href="https://example.com/path">External</a>
    <a href="/contact">Internal</a>
    <img src="https://cdn.example.com/image.webp" alt="Example">
  `);

  assert.match(result, /<h2>Useful heading<\/h2>/);
  assert.match(result, /href="https:\/\/example\.com\/path"[^>]*rel="noopener noreferrer"[^>]*target="_blank"/);
  assert.match(result, /href="\/contact"[^>]*rel="noopener noreferrer"/);
  assert.doesNotMatch(result, /href="\/contact"[^>]*target="_blank"/);
  assert.match(result, /loading="lazy"/);
});
