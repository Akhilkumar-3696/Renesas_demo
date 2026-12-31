/** Reusable SVG icon markup from the original design. */
"use strict";

(() => {
    const paths = {
        dashboard:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
        door:'<path d="M3 21h18M6 21V4l11-2v19M17 5h3v16M13 12h.01"/>',
        lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
        link:'<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
        network:'<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M5 16v-4h14v4"/>',
        serial:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h.01M12 10h.01M17 10h.01M9 14h.01M15 14h.01"/>',
        log:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h6"/>',
        settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/><circle cx="12" cy="12" r="8"/>',
        shield:'<path d="M12 2 3 6v6c0 5 4 8 9 10 5-2 9-5 9-10V6zM8 12l3 3 5-6"/>',
        info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7h.01"/>',
        refresh:'<path d="M20 7v5h-5M4 17v-5h5M5 8a8 8 0 0 1 13-3l2 3M19 16a8 8 0 0 1-13 3l-2-3"/>',
        logout:'<path d="M11 4H4v16h7M9 12h12M17 8l4 4-4 4"/>',
        menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
        chip:'<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
        clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        download:'<path d="M12 3v12M7 10l5 5 5-5M4 15v6h16v-6"/>'
    };

    window.Interlock.icon = function icon(name) {
        return `<span class="icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">${paths[name] || paths.info}</svg>
        </span>`;
    };
})();
