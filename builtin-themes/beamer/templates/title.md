---
description: First slide with title, subtitle, author, institute and date
---
<!--slide class="bm-title"-->
<div class="bm-title-page">
<div class="bm-title-box">
<div class="mr-h1" role="heading" aria-level="1">{{ headings.h1.current.title | default(deck.title) | default(slide.title) }}</div>
<div class="bm-subtitle">{{ deck.subtitle | default('') }}</div>
</div>
<div class="bm-author">{{ deck.author | default('') }}</div>
<div class="bm-institute">{{ deck.institute | default('') }}</div>
<div class="bm-title-date">{{ deck.date | default('') }}</div>
<div class="mr-title-extra">

{{ slots.content }}

</div>
</div>
