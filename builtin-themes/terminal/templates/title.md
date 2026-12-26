---
description: First slide with title, subtitle, author and date
---
<!--slide class="mr-title tm-screen has-dark-background" background-gradient="radial-gradient(90% 130% at 100% 0%, {{ vars.colors.coverGlow }}, {{ vars.colors.cover }} 70%)" overlay="{{ vars.titleFrame ? 'frame' : 'none' }}"-->
<div class="tm-window">
<div class="tm-bar"><i></i><i></i><i></i></div>
<div class="mr-title-text">
<div class="tm-prompt">slides {{ (deck.title | default(slide.title) | default('talk') | lower | split(' ') | slice(0, 3) | join('-')) | replace(':', '') }}.md</div>
<div class="mr-h1" role="heading" aria-level="1">{{ headings.h1.current.title | default(deck.title) | default(slide.title) }}<span class="tm-cursor"></span></div>
<div class="mr-subtitle">{{ deck.subtitle | default('') }}</div>
<div class="mr-byline">{{ [deck.author, deck.date, vars.event] | present | join(' · ') }}</div>
</div>
</div>
<div class="mr-title-extra">

{{ slots.content }}

</div>
