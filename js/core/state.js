/**
 * SHARED APPLICATION STATE
 * All pages read this object. Only the demo configuration is persisted.
 * Credentials, door contact states and events do not persist across reloads.
 */
"use strict";

(() => {
    const I = window.Interlock;

    function freshDefaults() {
        const defaults = I.config.defaults;
        return { ...defaults, names: [...defaults.names], pairs: [...defaults.pairs] };
    }

    function loadConfiguration() {
        const defaults = freshDefaults();
        try {
            const saved = JSON.parse(localStorage.getItem(I.config.storageKey) || "null");
            if (saved && I.config.doorCapacities.includes(saved.count)) {
                return { ...defaults, ...saved, user: defaults.user };
            }
        } catch (error) {
            // Local file storage can be blocked or unavailable.
        }
        return defaults;
    }

    I.state = {
        cfg: loadConfiguration(),
        page: "dashboard",
        authenticated: true, // Open the console immediately for the demo.
        demoPassword: I.config.defaultDemoPassword,
        doors: [],
        events: [],
        releaseLocks: {},
        releaseTimers: {}
    };

    I.storage = {
        save() {
            try {
                const { user, ...nonSensitive } = I.state.cfg;
                localStorage.setItem(I.config.storageKey, JSON.stringify(nonSensitive));
            } catch (error) {
                // Configuration still works for the current session.
            }
        },
        restoreDefaults() {
            I.state.cfg = freshDefaults();
            I.state.demoPassword = I.config.defaultDemoPassword;
        }
    };
})();
