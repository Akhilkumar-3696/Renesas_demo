/** ACCOUNT & SECURITY — Demo credential change form. */
"use strict";

(() => {
    const I = window.Interlock;
    const { header, icon, formWrap, field, button } = I.ui;

    function render() {
        return `
            ${header("Account & security", "Preview the administrator credential settings and sign-in flow.")}
            <div class="notice">${icon("info")}
                <span>Demo credentials are in-memory only, not secure authentication. Do not enter real passwords.</span>
            </div>
            ${formWrap("Administrator account", "Use a demonstration password only. Production must authenticate through HTTPS and the firmware backend.",
                `<div class="forms-grid">
                    ${field("Username", "user", I.state.cfg.user, "text", "", 'maxlength="30"')}
                    ${field("Current demo password", "current", "", "password")}
                    ${field("New demo password", "newpass", "", "password", "At least 8 characters.", 'minlength="8"')}
                    ${field("Confirm new demo password", "confirm", "", "password", "", 'minlength="8"')}
                 </div>`, "securityForm")}
            <section class="card panel form-panel" style="margin-top:17px">
                <h2>Login screen</h2>
                <p>Sign out to test the login with your current demo credentials.</p>
                ${button("Sign out", "logout", "logout")}
            </section>`;
    }

    function save(form) {
        return I.services.account.changeCredentials(form.value("user"), String(form.data.get("current")),
            String(form.data.get("newpass")), String(form.data.get("confirm")));
    }

    I.pages.security = { render, forms: { securityForm: save } };
})();
