---
title: Harvest results from twelve test plots
subtitle: What the dry spring changed
author: John Doe
date: 2026-05-04
---

---
<!--slide template=section agenda=true-->

## Results

---

### A dry spring, a good harvest

<!--columns widths="1.25fr 1fr"-->

- Yields rose in the **North**
    - with less water, see [the report](https://example.org)
- The South had a ==dry spring==
- `Sensors` failed twice

1. Measure
2. Compare

<!--slot right class=card-->

#### Next season

Add shade, and water in the *early* morning.

<!--columns-end-->

---

### Harvest per plot

```chart
type: bar
labels: [Plot 1, Plot 2, Plot 3, Plot 4, Plot 5]
series:
  - title: Last year
    data: [31, 28, 36, 33, 30]
  - title: This year
    data: [38, 35, 41, 34, 39]
width: 78%
```

---

### Table and code

| Plot | Soil | Yield |
| --- | --- | ---: |
| North | Clay | 41 |
| South | Sand | 29 |

```python
def mean(plots: list[float]) -> float:
    """Average yield."""  # in tons
    return sum(plots) / len(plots) if plots else 0.0
```

> [!warning] Two sensors failed
> Their values are missing in May.

---

### Diagram and formula

```mermaid
flowchart LR
    Seed --> Plant --> Harvest
    Rain --> Plant
```

---

### Formula and quote

$$ \bar{y} = \frac{1}{n} \sum_{i=1}^{n} y_i $$

> Water early, or not at all.

- [x] Plan
- [ ] Repeat[^1]

[^1]: In the same plots.

---
<!--slide template=statement-->

Water **early**, or not at all.

<!--slot source-->

Field handbook, page 12

---

### Colored boxes

<!--quadrants gap=1em-->
<!--slot nw class=card-->

**One** in a card

<!--slot ne class=accent-box-->

**Two** on the main color

- point

<!--slot sw-->

A [link](https://a.b) and <kbd>K</kbd>

<!--slot se-->

Muted text
<!--style class="muted"-->

<!--quadrants-end-->

---
<!--slide template=toc-->

---
<!--slide template=section-->

## Discussion
