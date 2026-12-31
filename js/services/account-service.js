/**
 * DEMO ACCOUNT SERVICE
 * This is only a browser-local login demonstration, not authentication.
 * Replace it with server-side authenticated sessions over HTTPS for production.
 */
"use strict";

(() => {
    const I = window.Interlock;
    const state = I.state;

    I.services.account = {
        signIn(username, password) {
            if (username !== state.cfg.user || password !== state.demoPassword) {
                return false;
            }
            state.authenticated = true;
            state.page = "dashboard";
            I.services.device.addEvent("Demo administrator signed in", "Account");
            return true;
        },

        signOut() {
            state.authenticated = false;
        },

        changeCredentials(username, currentPassword, newPassword, confirmation) {
            if (currentPassword !== state.demoPassword) {
                return "Current demo password is incorrect.";
            }
            if (newPassword !== confirmation) {
                return "New passwords do not match.";
            }
            if (!username) return "Username is required.";
            if (newPassword.length < 8) return "Use at least 8 characters.";
            state.cfg.user = username;
            state.demoPassword = newPassword;
            return null;
        }
    };
})();
