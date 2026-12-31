/** RS-485 — Configure the simulated shared serial bus. */
"use strict";

(() => {
    const I = window.Interlock;
    const { header, select, field, formWrap, button } = I.ui;

    // Add other supported protocol options here once reader documentation is confirmed.
    const baudRates = ["9600", "19200", "38400", "57600", "115200"];
    const parities = ["None", "Even", "Odd"];
    const stopBits = ["1", "2"];
    const protocols = ["Vendor protocol", "OSDP (planned)", "Modbus RTU (planned)"];

    function render() {
        const cfg = I.state.cfg;
        return `
            ${header("RS-485 configuration", "Configure the shared bus for biometric readers and access devices.")}
            ${formWrap("Serial bus settings",
                "Single RS-485 channel assumed for your PCB. Protocol fields must be confirmed against the biometric reader documentation.",
                `<div class="forms-grid">
                    ${select("Baud rate (bps)", "baud", cfg.baud, baudRates)}
                    ${select("Parity", "parity", cfg.parity, parities)}
                    ${select("Stop bits", "stop", cfg.stop, stopBits)}
                    ${field("Device address", "address", cfg.address, "number", "Proposed address range; protocol-specific.", 'min="1" max="247"')}
                    ${select("Protocol", "protocol", cfg.protocol, protocols, "No reader protocol implemented in the prototype.")}
                 </div>`, "serialForm")}
            <section class="card panel form-panel" style="margin-top:16px">
                <h2>Bus diagnostics</h2>
                <p>Request a simulated diagnostic event, not a real packet.</p>
                ${button("Run demo diagnostic", "serial-test", "refresh")}
            </section>`;
    }

    function save(form) {
        I.services.device.updateSettings({
            baud: form.value("baud"),
            parity: form.value("parity"),
            stop: form.value("stop"),
            address: Number(form.value("address")),
            protocol: form.value("protocol")
        });
        return null;
    }

    function handleAction(action) {
        if (action !== "serial-test") return false;
        I.ui.toast(I.services.device.runSerialDiagnostic());
        return true;
    }

    I.pages.serial = { render, forms: { serialForm: save }, handleAction };
})();
