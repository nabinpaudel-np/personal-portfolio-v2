import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
    extend: {
        theme: {
            // Font sizes, so a size class isn't mistaken for a text colour and dropped when merged.
            // The second row is the site's type scale (styles/brand.css).
            text: [
                "display-xs", "display-sm", "display-md", "display-lg", "display-xl", "display-2xl",
                "hero", "h2", "h3", "h4", "body-lg", "body", "ui", "meta",
            ],
        },
    },
});

/**
 * This function is a wrapper around the twMerge function.
 * It is used to merge the classes inside style objects.
 */
export const cx = twMerge;

/**
 * This function does nothing besides helping us to be able to
 * sort the classes inside style objects which is not supported
 * by the Tailwind IntelliSense by default.
 */
export function sortCx<T extends Record<string, string | number | Record<string, string | number | Record<string, string | number>>>>(classes: T): T {
    return classes;
}
