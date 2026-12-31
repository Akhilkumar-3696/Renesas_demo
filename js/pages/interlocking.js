/** INTERLOCKING — Pair matrix, release delay, rule validation and save. */
"use strict";

(() => {
    const I = window.Interlock;
    const { header, button, field, formWrap } = I.ui;

    function matrix() {
        const { count, pairs } = I.state.cfg;
        const ids = Array.from({ length: count }, (_, index) => index + 1);
        const rows = ids.map(a => `
            <tr>
                <th>${a}</th>
                ${ids.map(b => {
                    const pair = [Math.min(a, b), Math.max(a, b)].join("-");
                    if (a === b) return '<td class="diag">—</td>';
                    if (a > b) return `<td class="diag" id="mirror-${pair}">${pairs.includes(pair) ? "Linked" : "—"}</td>`;
                    return `<td><input type="checkbox" name="pair" value="${pair}"
                        aria-label="Interlock doors ${a} and ${b}" ${pairs.includes(pair) ? "checked" : ""}></td>`;
                }).join("")}
            </tr>`).join("");

        return `
            <div class="tablewrap">
                <table class="matrix">
                    <thead><tr><th>Door</th>${ids.map(id => `<th>${id}</th>`).join("")}</tr></thead>
                    <tbody>${rows}</tbody>
                </table>
            </div>`;
    }

    function render() {
        return header("Interlocking rules", "Configure which doors cannot be released at the same time.") +
            formWrap("Interlock matrix", "Select each door pair that must be mutually exclusive. Changes apply only in this demo.",
                `<div class="form-section">
                    <h3>Door pairing</h3>${matrix()}
                    <p class="muted" style="margin-top:12px">Checked = linked pair. Lower triangle mirrors the selected rules.</p>
                 </div>
                 <div class="inline-actions" style="margin-bottom:22px">
                    ${button("Select all pairs", "matrix:all", "", "sm")}
                    ${button("Clear all pairs", "matrix:none", "", "sm")}
                 </div>
                 <div class="forms-grid">
                    ${field("Release delay (seconds)", "delay", I.state.cfg.delay, "number",
                        "Wait after a connected door closes before granting another request.", 'min="0" max="120"')}
                 </div>`, "interlockForm");
    }

    function save(form) {
        if (!I.services.device.canChangeInterlocks()) {
            return "Close all simulated doors and wait for the release delay before changing rules.";
        }
        I.services.device.updateSettings({ pairs: form.data.getAll("pair"), delay: Number(form.value("delay")) });
        return null;
    }

    function handleAction(action) {
        if (action !== "matrix:all" && action !== "matrix:none") return false;
        document.querySelectorAll("input[name=pair]").forEach(input => {
            input.checked = action === "matrix:all";
            handleChange(input);
        });
        return true;
    }

    function handleChange(input) {
        if (input.name !== "pair") return;
        const mirror = document.getElementById("mirror-" + input.value);
        if (mirror) mirror.textContent = input.checked ? "Linked" : "—";
    }

    I.pages.interlock = { render, forms: { interlockForm: save }, handleAction, handleChange };
})();
