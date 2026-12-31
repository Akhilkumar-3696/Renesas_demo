/** SYSTEM INFORMATION — Platform details, device identity and capacity simulator. */
"use strict";

(() => {
    const I = window.Interlock;
    const { header, button, kv, select, field, formWrap, dialog, closeModal, toast } = I.ui;

    function render() {
        const cfg = I.state.cfg;
        return `
            ${header("System information", "Controller capabilities, network identity and simulation controls.",
                button("Export configuration", "export:json", "download"))}
            <div class="two-cols">
                <section class="card panel">
                    <h2>Controller information</h2>
                    <p>Expected platform based on your project.</p>
                    ${kv("Device name", cfg.deviceName)}
                    ${kv("MCU", "Renesas RA8M1")}
                    ${kv("RTOS", "ThreadX / Azure RTOS")}
                    ${kv("Network stack", "NetX Duo")}
                    ${kv("Door capacity", cfg.count + " simulated channels")}
                    ${kv("RS-485", "1 simulated bus")}
                    ${kv("Firmware status", "Not connected")}
                </section>
                <section class="card panel">
                    <h2>Hardware simulator</h2>
                    <p>Emulate a controller reporting different door counts to test the responsive interface.</p>
                    <form id="capacityForm">
                        ${select("Reported door capacity", "count", cfg.count, I.config.doorCapacities)}
                        <div class="form-actions"><button class="btn primary" type="submit">Apply capacity</button></div>
                    </form>
                    <p style="margin:15px 0 0">Changing the capacity resets simulated door states and removes rules for unavailable doors.</p>
                </section>
            </div>
            <div style="margin-top:17px">
                ${formWrap("Device identity", "Edit the identification fields displayed in this demo.",
                    `<div class="forms-grid">
                        ${field("Device name", "deviceName", cfg.deviceName, "text", "", 'maxlength="40"')}
                        ${select("Time zone", "timezone", cfg.timezone, ["Asia/Kolkata", "Asia/Shanghai", "UTC"])}
                     </div>`, "systemForm")}
            </div>
            <section class="card panel form-panel" style="margin-top:17px">
                <h2>Demo maintenance</h2>
                <p>Reset browser-stored values to the initial demo configuration.</p>
                ${button("Restore demo defaults", "reset", "refresh", "danger")}
            </section>`;
    }

    function saveIdentity(form) {
        if (!form.value("deviceName")) return "Device name is required.";
        I.services.device.updateSettings({
            deviceName: form.value("deviceName"),
            timezone: form.value("timezone")
        });
        return null;
    }

    function saveCapacity(form) {
        return I.services.device.setDemoCapacity(Number(form.value("count"))) ? null : "Unsupported simulated capacity.";
    }

    function handleAction(action) {
        switch (action) {
            case "export:json":
                I.services.exports.configuration();
                toast("Demo configuration exported.");
                return true;
            case "reset":
                dialog("Restore demo defaults?",
                    "All demo configuration, credentials and simulated door statuses will reset.",
                    "confirm:reset", "Restore defaults");
                return true;
            case "confirm:reset":
                I.services.device.restoreDefaults();
                closeModal();
                I.app.render();
                toast("Defaults restored.");
                return true;
            default:
                return false;
        }
    }

    I.pages.system = { render, forms: { systemForm: saveIdentity, capacityForm: saveCapacity }, handleAction };
})();
