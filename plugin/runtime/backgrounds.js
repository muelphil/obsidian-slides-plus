const CLASSES = ["has-dark-background", "has-light-background"];

/**
 * Reveal removes these classes when it starts, and sets them only for plain
 * colors. Remember those of the author and the template, for slides on
 * pictures, videos and gradients.
 *
 * @returns a function that puts them back
 */
export function keepBackgroundClasses(root) {
    const chosen = CLASSES.flatMap((name) =>
        [...root.querySelectorAll(`section.${name}`)].map((slide) => ({
            slide,
            name,
        })),
    );
    return () => {
        for (const { slide, name } of chosen) {
            slide.classList.remove(...CLASSES);
            slide.classList.add(name);
            if (!slide.classList.contains("present")) continue;
            root.classList.remove(...CLASSES);
            root.classList.add(name);
        }
    };
}
