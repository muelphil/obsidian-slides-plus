---
description: The contents before a section, with the others grayed out. Its H2 is the title
props:
  title: Outline
  agenda: false
---
<!--slide class="mr-default bm-section"-->
<div class="mr-content">

<div class="mr-h3" role="heading" aria-level="3">{{ props.title }}</div>

<nav class="se-toc">
<!--for section in headings.h2.items-->
<a class="se-toc-item se-toc-2{{ section.active ? '' : ' bm-shaded' }}" href="{{ section.href }}"><span class="se-toc-index">{{ section.index }}</span> <span class="se-toc-title">{{ section.title }}</span></a>
<!--if section.active and props.agenda-->
<!--for item in section.children | unique('title')-->
<a class="se-toc-item se-toc-3" href="{{ item.href }}"><span class="se-toc-title">{{ item.title }}</span></a>
<!--forend-->
<!--ifend-->
<!--forend-->
</nav>

<div class="bm-section-text">

{{ slots.content }}

</div>
</div>
