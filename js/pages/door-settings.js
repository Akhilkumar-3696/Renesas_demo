/** DOOR SETTINGS — Door names and timing fields, plus their save handler. */
"use strict";

(() => {
    const I = window.Interlock;
    const { icon, header, field, formWrap } = I.ui;

    function render() {
        const { cfg, doors } = I.state;
        const fields = doors.map(door =>
            field("Door " + door.id + " label", "name" + door.id,
                  I.services.device.getDoorName(door.id), "text", "", 'maxlength="40"')
        ).join("");

        return `
            ${header("Door settings", "Define names and timing parameters for detected door channels.")}
            <div class="notice">${icon("info")}
                <span>Hardware capacity is provided by the controller API in production. Demo capacity: ${cfg.count} doors.</span>
            </div>
            ${formWrap("Door channel configuration",
                "Names are displayed throughout the console. Timing values are illustrative until firmware validation is implemented.",
                `<div class="forms-grid">${fields}</div>
                 <div class="form-section" style="margin-top:24px">
                    <h3>Timing parameters</h3>
                    <div class="forms-grid">
                        ${field("Unlock duration (s)", "unlock", cfg.unlock, "number",
                            "Demo unlock request stays active until closed manually.", 'min="1" max="120"')}
                        ${field("Door-held-open timeout (s)", "forced", cfg.forced, "number",
                            "Proposed firmware setting.", 'min="1" max="600"')}
                    </div>
                 </div>`, "doorsForm")}`;
    }

    function save(form) {
        const names = I.state.doors.map(door => form.value("name" + door.id));
        if (names.some(name => !name)) return "Please provide a name for every door.";

        I.services.device.updateSettings({
            names,
            unlock: Number(form.value("unlock")),
            forced: Number(form.value("forced"))
        });
        return null;
    }

    I.pages.doors = { render, forms: { doorsForm: save } };
})();
