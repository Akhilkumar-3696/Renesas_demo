/** LOGIN — The sign-in screen and demo credential submission. */
"use strict";

(() => {
    const I = window.Interlock;
    const { icon, field } = I.ui;

    function render() {
        return `
            <div class="login-shell">
                <div class="login-left">
                    <div class="brand-mark">${icon("shield")}</div>
                    <h1>Interlock Control Console</h1>
                    <p>Embedded access control gateway for Renesas RA8M1. Configure door interlocking, communication and device parameters.</p>
                    <p>Frontend prototype · Demo mode only</p>
                </div>
                <div class="login-right">
                    <form class="login-form" id="loginForm">
                        <h2>Sign in</h2>
                        <p class="muted">Administrator access</p>
                        ${field("Username", "username", "", "text")}
                        ${field("Password", "password", "", "password")}
                        <div class="error" id="formError"></div>
                        <button class="btn primary" type="submit">Sign in</button>
                        <p class="muted" style="font-size:13px">Initial demo login: ${I.ui.esc(I.config.defaults.user)} / ${I.ui.esc(I.config.defaultDemoPassword)}<br>Use only demo credentials.</p>
                    </form>
                </div>
            </div>`;
    }

    function signIn(form) {
        if (!I.services.account.signIn(form.value("username"), String(form.data.get("password")))) {
            return "Incorrect demo username or password.";
        }
        return null;
    }

    I.pages.login = { render, forms: { loginForm: signIn } };
})();
