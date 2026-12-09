/*
 * Shared behaviour for the tools in public/apps/:
 *   - the header's light/dark switch. Same localStorage key ("theme") and class ("dark-mode") as the
 *     site, so a choice made on one carries to the other. The saved choice is applied before first
 *     paint by the inline script in each page's <head>.
 *   - the footer year.
 */
(function () {
    var root = document.documentElement;
    var KEY = "theme";
    var DARK = "dark-mode";
    var toggles = document.querySelectorAll("[data-theme-toggle]");

    function sync() {
        var dark = root.classList.contains(DARK);
        toggles.forEach(function (button) {
            button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
            button.setAttribute("title", dark ? "Light mode" : "Dark mode");
        });
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute("content", dark ? "#0b0f17" : "#ffffff");
    }

    toggles.forEach(function (button) {
        button.addEventListener("click", function () {
            var dark = !root.classList.contains(DARK);
            // Switch in one step: no element fades on its own schedule (as on the site).
            root.classList.add("theme-switching");
            root.classList.toggle(DARK, dark);
            getComputedStyle(root).color; // apply the new colours before transitions come back
            root.classList.remove("theme-switching");
            try {
                localStorage.setItem(KEY, dark ? "dark" : "light");
            } catch (e) {}
            sync();
        });
    });

    document.querySelectorAll("[data-year]").forEach(function (el) {
        el.textContent = new Date().getFullYear();
    });

    sync();
})();
