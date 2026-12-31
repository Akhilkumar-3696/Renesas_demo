/** Download configuration JSON and event CSV from the local demo. */
"use strict";

(() => {
    const I = window.Interlock;

    function download(name, body, type) {
        const url = URL.createObjectURL(new Blob([body], { type }));
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = name;
        anchor.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    I.services.exports = {
        configuration() {
            const { user, ...safe } = I.state.cfg;
            download("interlock-demo-config.json", JSON.stringify({ ...safe, mode: "demo" }, null, 2), "application/json");
        },

        events() {
            const csvCell = value => '"' + String(value).replaceAll('"', '""') + '"';
            const rows = I.state.events.map(event =>
                [event.time, event.event, event.source, event.level].map(csvCell).join(",")
            );
            download("interlock-demo-events.csv", ["Time,Event,Source,Level", ...rows].join("\n"), "text/csv");
        }
    };
})();
