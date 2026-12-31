/**
 * OVERVIEW PAGE
 * Change metric cards, door cards, controller summary and recent events here.
 */
"use strict";

(() => {
    const I = window.Interlock;
    const state = I.state;
    const device = I.services.device;
    const { esc, icon, badge, button, header, section, kv, metric, eventTable } = I.ui;

    function doorCard(door) {
        const status = device.getDoorStatus(door);
        const color = door.open || status === "Delay active" ? "amber" :
                      status === "Interlocked" ? "" : "green";

        return `
            <article class="card door-card">
                <div class="row">
                    <div class="door-icon">${icon("door")}</div>
                    ${badge(status, color)}
                </div>
                <h3>Door ${door.id}</h3>
                <div class="desc">${esc(device.getDoorName(door.id))}</div>
                <div class="door-details">
                    <div class="row">
                        <span>Door sensor</span>
                        <strong class="status ${door.open ? "amber" : ""}">${door.open ? "Open" : "Closed"}</strong>
                    </div>
                    <div class="row"><span>Relay</span><strong>${door.open ? "Active" : "Idle"}</strong></div>
                </div>
                ${button(door.open ? "Simulate close" : "Simulate request", "door:" + door.id, "", "sm")}
            </article>`;
    }

    function interlockTopology() {
        if (!state.cfg.pairs.length) {
            return '<div class="empty">No interlocking pairs configured.</div>';
        }

        return state.cfg.pairs.map(pair => {
            const [a, b] = pair.split("-");
            return `
                <div class="pair">
                    <span class="node">${icon("door")}Door ${esc(a)}</span>
                    <span class="connector"></span>
                    <span class="node">${icon("door")}Door ${esc(b)}</span>
                    ${badge("Linked", "blue")}
                </div>`;
        }).join("");
    }

    function render() {
        const cfg = state.cfg;
        const opened = state.doors.filter(door => door.open).length;

        return `
            ${header("Controller overview", "Monitor door status and manage your interlocking gateway.",
                button("Refresh", "refresh", "refresh") +
                button("Configure doors", "nav:doors", "settings", "primary"))}

            <div class="notice">
                ${icon("info")}
                <span><b>Demo mode.</b> Door states and hardware capacity are simulated, not connected to your PCB.</span>
                ${button("Device simulator", "nav:system", "", "sm")}
            </div>

            <div class="metric-grid">
                ${metric("Hardware capacity", cfg.count, "Doors detected in demo", "chip")}
                ${metric("Locked doors", cfg.count - opened, "Secure relay state", "lock", "green")}
                ${metric("Open doors", opened, "Simulated sensor state", "door", "amber")}
                ${metric("Interlocking pairs", cfg.pairs.length, cfg.delay + " s release delay", "link")}
            </div>

            ${section("Door status", "Simulated contact and relay feedback", badge("SIMULATION", "blue"))}
            <div class="doors-grid">${state.doors.map(doorCard).join("")}</div>

            <div class="two-cols">
                <section class="card panel">
                    ${section("Interlocking topology", "Configured mutual exclusion rules",
                        '<button class="link-btn" data-action="nav:interlock">Edit rules</button>')}
                    ${interlockTopology()}
                    <div class="kv row"><span>Release delay</span><b>${esc(cfg.delay)} seconds</b></div>
                </section>
                <section class="card panel">
                    ${section("Controller details", "Gateway configuration",
                        '<button class="link-btn" data-action="nav:system">View details</button>')}
                    ${kv("Processor", "Renesas RA8M1")}
                    ${kv("Operating system", "ThreadX / Azure RTOS")}
                    ${kv("IP address", cfg.ip)}
                    ${kv("RS-485 bus", "1 channel · " + cfg.baud + " bps")}
                    ${kv("Firmware", "Prototype / not detected")}
                </section>
            </div>

            <section class="card panel" style="margin-top:17px">
                ${section("Recent activity", "Latest controller events",
                    '<button class="link-btn" data-action="nav:events">View event log</button>')}
                ${eventTable(state.events.slice(0, 5))}
            </section>`;
    }

    function handleAction(action) {
        if (action === "refresh") {
            I.app.render();
            I.ui.toast("Demo status refreshed.");
            return true;
        }
        if (action.startsWith("door:")) {
            const message = device.requestDoor(Number(action.slice(5)), () => {
                if (state.authenticated && state.page === "dashboard") I.app.render();
            });
            I.app.render();
            if (message) I.ui.toast(message);
            return true;
        }
        return false;
    }

    I.pages.dashboard = { render, handleAction };
})();
