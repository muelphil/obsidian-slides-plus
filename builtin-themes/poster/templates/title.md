---
description: First slide with title, subtitle, author and date
---
<!--slide class="mr-title{{ (vars.colors.cover | contrast) == '#ffffff' ? ' has-dark-background' : '' }}{{ (deck.title | default(slide.title) | length) > 60 ? ' po-longer' : (deck.title | default(slide.title) | length) > 24 ? ' po-long' : '' }}" background-gradient="radial-gradient(90% 130% at 100% 0%, {{ vars.colors.coverGlow }}, {{ vars.colors.cover }} 78%)" overlay="{{ vars.titleFrame ? 'frame' : 'none' }}"-->
<div class="mr-title-text">
<div class="mr-h1" role="heading" aria-level="1">{{ headings.h1.current.title | default(deck.title) | default(slide.title) }}</div>
<div class="mr-subtitle">{{ deck.subtitle | default('') }}</div>
<div class="mr-byline">{{ [deck.author, deck.date, vars.event] | present | join(' · ') }}</div>
</div>
<div class="mr-title-extra">

{{ slots.content }}

</div>
