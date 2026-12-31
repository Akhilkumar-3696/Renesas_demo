/**
 * APPLICATION CONTROLLER / ENTRY POINT
 *
 * Responsibilities: route to pages, attach browser event handlers, render UI,
 * and coordinate configuration saves. Page-specific logic belongs in js/pages.
 */
"use strict";

(() => {
    const I = window.Interlock;
    const state = I.state;

    function activePage() {
        return state.authenticated ? I.pages[state.page] : I.pages.login;
    }

    function render() {
        const root = document.getElementById("root");
        const content = activePage().render();
        root.innerHTML = state.authenticated ? I.layout.render(content) : content;
    }

    function navigate(page) {
        if (!I.pages[page] || page === "login" || !state.authenticated) return;
        state.page = page;
        render();
        window.scrollTo(0, 0);
    }

    // All clickable controls use data-action attributes, avoiding duplicate handlers.
    function handleClick(event) {
        const button = event.target.closest("[data-action]");
        if (!button) return;
        const action = button.dataset.action;

        if (action.startsWith("nav:")) {
            navigate(action.slice(4));
            return;
        }

        switch (action) {
            case "menu":
                document.getElementById("sidebar")?.classList.toggle("open");
                return;
            case "logout":
                I.services.account.signOut();
                render();
                I.ui.toast("Signed out of demo.");
                return;
            case "modal:close":
                I.ui.closeModal();
                return;
        }

        // Delegate page-specific actions to that page's own module.
        activePage().handleAction?.(action);
    }

    function formError(message) {
        const error = document.getElementById("formError");
        if (error) error.textContent = message;
        else I.ui.toast(message);
    }

    function handleSubmit(event) {
        event.preventDefault();
        const element = event.target;
        const handler = activePage().forms?.[element.id];
        if (!handler) return;

        const data = new FormData(element);
        const form = { data, value: key => String(data.get(key) || "").trim() };
        const error = handler(form);
        if (error) {
            formError(error);
            return;
        }

        if (element.id === "loginForm") {
            render();
            I.ui.toast("Welcome to the console.");
            return;
        }

        I.storage.save();
        I.services.device.addEvent(I.layout.pageLabel() + " updated", "Configuration", "Success");
        render();
        I.ui.toast("Demo settings saved. No physical controller changed.");
    }

    function handleKey(event) {
        if (event.key !== "Escape") return;
        I.ui.closeModal();
        document.getElementById("sidebar")?.classList.remove("open");
    }

    I.app = { render, navigate };

    // Initialise demo hardware before displaying the dashboard.
    I.services.device.startSimulation();
    document.addEventListener("click", handleClick);
    document.addEventListener("submit", handleSubmit);
    document.addEventListener("input", event => activePage().handleInput?.(event.target));
    document.addEventListener("change", event => activePage().handleChange?.(event.target));
    document.addEventListener("keydown", handleKey);
    render();
})();
