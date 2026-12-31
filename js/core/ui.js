/**
 * SHARED UI COMPONENTS
 * These functions generate consistent buttons, cards, headings and form fields.
 * Escape user-provided text before inserting it into HTML.
 */
"use strict";

(() => {
    const I = window.Interlock;
    const icon = I.icon;

    function esc(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
        })[char]);
    }

    function badge(text, color = "") {
        return `<span class="badge ${color}">${esc(text)}</span>`;
    }

    function button(text, action, iconName = "", type = "") {
        return `<button type="button" class="btn ${type}" data-action="${action}">${iconName ? icon(iconName) : ""}${esc(text)}</button>`;
    }

    function header(title, subtitle, actions = "") {
        return `
            <div class="pagehead">
                <div><h1>${esc(title)}</h1><p>${esc(subtitle)}</p></div>
                <div class="inline-actions">${actions}</div>
            </div>`;
    }

    function section(title, subtitle, actions = "") {
        return `
            <div class="section-head">
                <div><h2>${esc(title)}</h2>${subtitle ? `<p>${esc(subtitle)}</p>` : ""}</div>
                ${actions}
            </div>`;
    }

    function kv(label, value) {
        return `<div class="row kv"><span>${esc(label)}</span><b>${esc(value)}</b></div>`;
    }

    function metric(label, number, subtitle, iconName, color = "") {
        return `
            <div class="card metric">
                <div class="row">
                    <label>${esc(label)}</label>
                    <div class="micon ${color}">${icon(iconName)}</div>
                </div>
                <strong>${esc(number)}</strong>
                <small>${esc(subtitle)}</small>
            </div>`;
    }

    function field(label, name, value, type = "text", help = "", extra = "") {
        return `
            <div class="field">
                <label for="${name}">${esc(label)}</label>
                <input id="${name}" name="${name}" type="${type}" value="${esc(value)}" ${extra} required>
                ${help ? `<small>${esc(help)}</small>` : ""}
            </div>`;
    }

    function select(label, name, value, options, help = "") {
        return `
            <div class="field">
                <label for="${name}">${esc(label)}</label>
                <select id="${name}" name="${name}">
                    ${options.map(option => `<option value="${esc(option)}" ${String(option) === String(value) ? "selected" : ""}>${esc(option)}</option>`).join("")}
                </select>
                ${help ? `<small>${esc(help)}</small>` : ""}
            </div>`;
    }

    function formWrap(title, subtitle, body, id) {
        return `
            <section class="card panel form-panel">
                <h2>${esc(title)}</h2>
                <p>${esc(subtitle)}</p>
                <form id="${id}">
                    ${body}
                    <div class="error" id="formError" role="alert"></div>
                    <div class="form-actions">
                        ${button("Cancel changes", "nav:" + I.state.page)}
                        <button class="btn primary" type="submit">Save settings</button>
                    </div>
                </form>
            </section>`;
    }

    function eventTable(events) {
        return `
            <div class="tablewrap">
                <table class="events">
                    <thead><tr><th>Time</th><th>Event</th><th>Source</th><th>Level</th></tr></thead>
                    <tbody>
                        ${events.map(event => `
                            <tr>
                                <td class="muted">${esc(event.time)}</td>
                                <td>${esc(event.event)}</td>
                                <td class="muted">${esc(event.source)}</td>
                                <td>${badge(event.level, event.level === "Warning" ? "amber" : event.level === "Success" ? "green" : "")}</td>
                            </tr>`).join("")}
                        ${events.length ? "" : '<tr><td colspan="4" class="empty">No events found.</td></tr>'}
                    </tbody>
                </table>
            </div>`;
    }

    let toastTimer;

    function toast(message) {
        const element = document.getElementById("toast");
        element.textContent = message;
        element.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { element.hidden = true; }, 3800);
    }

    function dialog(title, description, action, confirm = "Confirm") {
        const modal = document.getElementById("modal");
        modal.innerHTML = `
            <div class="modal" role="dialog" aria-modal="true" aria-labelledby="dialogtitle">
                <h2 id="dialogtitle">${esc(title)}</h2>
                <p>${esc(description)}</p>
                <div class="form-actions">
                    ${button("Cancel", "modal:close")}
                    ${button(confirm, action, "", "primary")}
                </div>
            </div>`;
        modal.hidden = false;
        modal.querySelector("button").focus();
    }

    function closeModal() {
        document.getElementById("modal").hidden = true;
    }

    I.ui = { esc, icon, badge, button, header, section, kv, metric, field,
             select, formWrap, eventTable, toast, dialog, closeModal };
})();
