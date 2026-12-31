/** NETWORK — IPv4 configuration UI and address validation. */
"use strict";

(() => {
    const I = window.Interlock;
    const { header, field, formWrap, kv } = I.ui;

    function render() {
        const cfg = I.state.cfg;
        return `
            ${header("Network settings", "Configure local Ethernet access to the embedded web server.")}
            ${formWrap("IPv4 configuration",
                "These settings are saved in the browser demo only. A real controller should apply network changes safely with a recovery mechanism.",
                `<div class="form-section">
                    <label class="field check"><input type="checkbox" name="dhcp" ${cfg.dhcp ? "checked" : ""}>
                        Obtain IP address automatically (DHCP)
                    </label>
                 </div>
                 <div class="forms-grid">
                    ${field("IPv4 address", "ip", cfg.ip, "text", "Static address, when DHCP is disabled.")}
                    ${field("Subnet mask", "mask", cfg.mask)}
                    ${field("Default gateway", "gateway", cfg.gateway)}
                 </div>`, "networkForm")}
            <section class="card panel form-panel" style="margin-top:16px">
                <h2>Current web server</h2>
                ${kv("Device address", cfg.ip)}
                ${kv("Proposed server", "NetX Duo HTTP/HTTPS")}
                ${kv("Connection", "Demo only")}
            </section>`;
    }

    function isIPv4(address) {
        return /^\d{1,3}(\.\d{1,3}){3}$/.test(address) &&
               address.split(".").every(part => Number(part) <= 255 && String(Number(part)) === part);
    }

    function isSubnetMask(mask) {
        const binary = mask.split(".").map(part => Number(part).toString(2).padStart(8, "0")).join("");
        return /^1*0*$/.test(binary);
    }

    function save(form) {
        if (!["ip", "mask", "gateway"].every(key => isIPv4(form.value(key)))) {
            return "Enter valid IPv4 addresses without leading zeros.";
        }
        if (!isSubnetMask(form.value("mask"))) {
            return "Subnet mask must have contiguous network bits.";
        }
        I.services.device.updateSettings({
            ip: form.value("ip"),
            mask: form.value("mask"),
            gateway: form.value("gateway"),
            dhcp: form.data.has("dhcp")
        });
        return null;
    }

    I.pages.network = { render, forms: { networkForm: save } };
})();
