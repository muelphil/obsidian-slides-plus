---
description: Status line with section, title of the deck and slide number
---
<!--if vars.sections == 'top'-->
<header class="mr-header">
<!--sections level=2-->
</header>
<!--ifend-->
<footer class="tm-status">
<!--if vars.sections == 'bottom' or vars.sections == true-->
<span class="tm-section">{{ headings.h2.current.title | default('start') }}</span>
<!--ifend-->
<span class="tm-title">{{ deck.title | default('') }}</span>
<span class="tm-page">{{ slide.number }}/{{ slide.total }}</span>
<span class="tm-percent">{{ slide.progress | percent }}</span>
</footer>
