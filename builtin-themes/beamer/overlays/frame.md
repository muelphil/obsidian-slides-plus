---
description: Footline with author, title, date and slide number, and navigation symbols
---
<!--if vars.symbols-->
<svg class="bm-symbols" viewBox="0 0 330 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M8 5 v10 l-8 -5 z" fill="currentColor"/><rect x="13" y="5" width="13" height="10"/><path d="M31 5 v10 l8 -5 z" fill="currentColor"/><path d="M60 5 v10 l-8 -5 z" fill="currentColor"/><path d="M65 7 h11 v9 h-11 z M67.5 7 v-2.5 h11 v9 h-2.5 M70 4.5 v-2.5 h11 v9 h-2.5"/><path d="M86 5 v10 l8 -5 z" fill="currentColor"/><path d="M116 5 v10 l-8 -5 z" fill="currentColor"/><path d="M125 4 h12 M121 8 h16 M125 12 h12 M121 16 h16" stroke-opacity=".55"/><path d="M121 8 h16"/><path d="M142 5 v10 l8 -5 z" fill="currentColor"/><path d="M172 5 v10 l-8 -5 z" fill="currentColor"/><path d="M177 4 h16 M181 8 h12 M181 12 h12 M177 16 h16"/><path d="M198 5 v10 l8 -5 z" fill="currentColor"/><path d="M224 4 h16 M228 8 h12 M228 12 h12 M224 16 h16"/><path d="M272 15 h-6 a5 5 0 0 1 0 -10 h6"/><path d="M269 5 l5 -4 v8 z" fill="currentColor" transform="rotate(180 271.5 5)"/><circle cx="289" cy="8.5" r="5"/><path d="M293 12.5 l5 5"/><path d="M304 15 h6 a5 5 0 0 0 0 -10 h-6"/><path d="M302 5 l5 -4 v8 z" fill="currentColor"/></svg>
<!--ifend-->
<footer class="bm-footline">
<span>{{ deck.author | default('') }}{{ deck.institute ? '  (' ~ deck.institute ~ ')' : '' }}</span>
<span>{{ deck.shortTitle | default(deck.title) | default('') }}</span>
<span class="bm-date"><span>{{ deck.date | default('') }}</span><span>{{ slide.number }} / {{ slide.total }}</span></span>
</footer>
