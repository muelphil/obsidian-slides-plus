import { evaluate, type Filters } from "../expression/evaluate";
import type { Print } from "../expression/print";
import { type Dict, isDict, type Report } from "../types";
import { LayeredScope } from "./scope";

const EXPRESSION = /\{\{([\s\S]*?)\}\}/g;

export interface DeriveOptions {
    filters: Filters;
    print: Print;
    report: Report;
}

/**
 * Values may be calculated from others: `cover: "{{ vars.primary | darken }}"`.
 * They are calculated when they are read, so a slide that sets `primary` gets
 * its own shades.
 */
export function deriveVars(values: Dict, options: DeriveOptions): Dict {
    const root: Dict = {};
    return defineAll(root, values, { vars: root }, options);
}

/** Fill in expressions in settings, such as the colors of diagrams. */
export function fillIn<T>(value: T, scope: Dict, options: DeriveOptions): T {
    if (Array.isArray(value)) {
        return value.map((item: unknown) => fillIn(item, scope, options)) as T;
    }
    if (isDict(value)) {
        return Object.fromEntries(
            Object.entries(value).map(([key, item]) => [
                key,
                fillIn(item, scope, options),
            ]),
        ) as T;
    }
    return (
        typeof value === "string" ? print(value, scope, options) : value
    ) as T;
}

function defineAll(
    target: Dict,
    values: Dict,
    scope: Dict,
    options: DeriveOptions,
): Dict {
    for (const [key, value] of Object.entries(values)) {
        if (isDict(value)) {
            target[key] = defineAll({}, value, scope, options);
        } else if (typeof value === "string" && value.includes("{{")) {
            defineLazy(target, key, value, scope, options);
        } else {
            target[key] = value;
        }
    }
    return target;
}

function defineLazy(
    target: Dict,
    key: string,
    source: string,
    scope: Dict,
    options: DeriveOptions,
): void {
    let isBusy = false;
    Object.defineProperty(target, key, {
        enumerable: true,
        configurable: true,
        get: () => {
            if (isBusy) {
                options.report(
                    `The value "${key}" is calculated from itself`,
                    "error",
                );
                return "";
            }
            isBusy = true;
            try {
                return print(source, scope, options);
            } finally {
                isBusy = false;
            }
        },
        // A slide that sets the value replaces the calculation.
        set: (value: unknown) => {
            Object.defineProperty(target, key, {
                enumerable: true,
                configurable: true,
                writable: true,
                value,
            });
        },
    });
}

function print(
    source: string,
    scope: Dict,
    { filters, print, report }: DeriveOptions,
): string {
    const layers = new LayeredScope([scope]);
    return source.replace(EXPRESSION, (_, expression: string) => {
        try {
            return print(evaluate(expression, layers, filters, print));
        } catch (error) {
            report(
                `Cannot calculate "${expression.trim()}": ${(error as Error).message}`,
                "error",
            );
            return "";
        }
    });
}
