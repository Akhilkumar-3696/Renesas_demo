/** EVENT LOG — Search, filter, clear and export simulated events. */
"use strict";

(() => {
    const I = window.Interlock;
    const { header, button, eventTable, dialog, closeModal, toast } = I.ui;

    function render() {
        return `
            ${header("Event log", "Review simulated access and configuration history.", button("Export CSV", "export:csv", "download"))}
            <section class="card panel">
                <div class="filter">
                    <input id="search" aria-label="Search events" placeholder="Search events..." type="search">
                    <select id="level" aria-label="Filter events">
                        <option value="">All levels</option>
                        <option>Info</option><option>Success</option><option>Warning</option>
                    </select>
                    ${button("Clear demo log", "clear-log", "", "danger sm")}
                </div>
                <div id="eventlist">${eventTable(I.state.events)}</div>
            </section>`;
    }

    function updateFilter() {
        const query = (document.getElementById("search")?.value || "").toLowerCase();
        const level = document.getElementById("level")?.value || "";
        const list = document.getElementById("eventlist");
        if (!list) return;
        const filtered = I.state.events.filter(event =>
            (!level || event.level === level) && JSON.stringify(event).toLowerCase().includes(query)
        );
        list.innerHTML = eventTable(filtered);
    }

    function handleInput(input) {
        if (input.id === "search") updateFilter();
    }

    function handleChange(input) {
        if (input.id === "level") updateFilter();
    }

    function handleAction(action) {
        switch (action) {
            case "export:csv":
                I.services.exports.events();
                return true;
            case "clear-log":
                dialog("Clear demo log?", "This deletes the events in this browser session.", "confirm:clear", "Clear log");
                return true;
            case "confirm:clear":
                I.services.device.clearEvents();
                closeModal();
                I.app.render();
                toast("Demo log cleared.");
                return true;
            default:
                return false;
        }
    }

    I.pages.events = { render, handleInput, handleChange, handleAction };
})();
