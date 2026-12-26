import { backgroundClass } from "../../core/expression/colors";
import type { AttributeTransformer, Properties } from "./index";

export class BackgroundTransformer implements AttributeTransformer {
    transform(element: Properties) {
        const bg = element.getAttribute("bg");
        const target = element.getAttribute("onTarget");

        if (bg !== undefined) {
            const textClass = backgroundClass(bg);

            if (textClass) {
                // The author knows better, as with a picture above the color.
                const isChosen =
                    element.hasClass("has-light-background") ||
                    element.hasClass("has-dark-background");
                if (!isChosen) element.addClass(textClass);

                element.deleteAttribute("bg");
                if (target && target === "slide") {
                    element.deleteAttribute("data-background-image");
                    element.deleteAttribute("data-background-color");
                    element.addAttribute("data-background-color", bg);
                } else {
                    element.addStyle("background-color", bg);
                }
            } else {
                element.deleteAttribute("bg");
                if (target && target === "slide") {
                    element.deleteAttribute("data-background-color");
                    element.deleteAttribute("data-background-image");
                    element.addAttribute("data-background-image", bg);
                }
            }
        }
    }
}
