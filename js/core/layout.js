/** COMMON LAYOUT — Brand, sidebar navigation, top bar and footer. */
"use strict";

(() => {
    const I = window.Interlock;
    const { icon, badge, esc } = I.ui;
    const tabs = [
        { id: "dashboard", label: "Overview", icon: "dashboard" },
        { id: "doors", label: "Door settings", icon: "door" },
        { id: "interlock", label: "Interlocking", icon: "link" },
        { id: "network", label: "Network", icon: "network" },
        { id: "serial", label: "RS-485", icon: "serial" },
        { id: "events", label: "Event log", icon: "log" },
        { id: "system", label: "System information", icon: "chip" },
        { id: "security", label: "Account & security", icon: "shield" }
    ];

    function pageLabel() {
        return tabs.find(tab => tab.id === I.state.page)?.label || "Overview";
    }

    function navButton(tab) {
        return `<button class="nav-btn ${I.state.page === tab.id ? "active" : ""}" data-action="nav:${tab.id}">${icon(tab.icon)}${esc(tab.label)}</button>`;
    }

    function sidebar() {
        const cfg = I.state.cfg;
        return `
            <aside class="sidebar" id="sidebar">
                <div class="brand">
                    <div class="brand-mark">${icon("shield")}</div>
                    <div><strong>INTERLOCK</strong><small>Control console</small></div>
                </div>
                <div class="nav-caption">Monitor & configure</div>
                ${tabs.slice(0, 6).map(navButton).join("")}
                <div class="nav-caption">Administration</div>
                ${tabs.slice(6).map(navButton).join("")}
                <div class="nav-bottom">
                    <div class="device-nav">
                        <strong>${esc(cfg.deviceName)}</strong>
                        <div class="row"><small>${esc(cfg.ip)}</small></div>
                        <div class="row"><small><span class="dot amber"></span>Demo mode</small></div>
                    </div>
                    <button class="nav-btn" data-action="logout">${icon("logout")}Sign out</button>
                </div>
            </aside>`;
    }

    function topbar() {
        const username = I.state.cfg.user;
        return `
            <header class="topbar">
                <div class="row">
                    <button class="menu-toggle" aria-label="Open navigation" data-action="menu">${icon("menu")}</button>
                    <div class="crumb">Console / <b>${esc(pageLabel())}</b></div>
                </div>
                <div class="top-actions">
                    ${badge("DEMO MODE", "amber")}
                    <div class="profile">
                        <span class="avatar">${esc(username[0]?.toUpperCase() || "A")}</span>
                        <div class="profile-name"><b>${esc(username)}</b><br><span class="muted">Administrator</span></div>
                    </div>
                </div>
            </header>`;
    }

    function render(content) {
        return `
            <div class="shell">
                ${sidebar()}
                <main class="main">
                    ${topbar()}
                    <div class="content">
                        ${content}
                        <div class="footer">Renesas RA8M1 · Frontend prototype · All hardware data simulated</div>
                    </div>
                </main>
            </div>`;
    }

    I.layout = { render, pageLabel };
})();
