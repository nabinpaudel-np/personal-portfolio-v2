/**
 * Colour theme. Dark is the default and is what the server renders (`<html class="dark-mode">`,
 * Untitled UI's convention); the header toggle (components/layout/ThemeToggle.tsx) switches it and
 * remembers the choice in localStorage.
 */

export const THEME_KEY = "theme";
export const DARK_CLASS = "dark-mode";

/** Inline and render-blocking in <head> (app/layout.tsx): applies a saved light choice before first paint. */
export const THEME_SCRIPT = `try{if(localStorage.getItem("${THEME_KEY}")==="light")document.documentElement.classList.remove("${DARK_CLASS}")}catch(e){}`;
