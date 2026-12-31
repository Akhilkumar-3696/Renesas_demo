/**
 * DEVICE SERVICE — SIMULATION ONLY.
 * This is the integration boundary for future NetX Duo REST API calls.
 * No physical doors, readers, GPIOs or network settings are controlled.
 *
 * The production firmware must enforce every interlock itself, independently
 * of the browser. The demo algorithm is for visualization, not safety logic.
 */
"use strict";

(() => {
    const I = window.Interlock;
    const state = I.state;

    function resetDoors() {
        Object.values(state.releaseTimers).forEach(clearTimeout);
        state.releaseTimers = {};
        state.releaseLocks = {};
        state.doors = Array.from(
            { length: state.cfg.count },
            (_, index) => ({ id: index + 1, open: false })
        );
    }

    function addEvent(event, source = "Controller", level = "Info") {
        state.events.unshift({
            time: new Date().toLocaleTimeString("en-GB"),
            event,
            source,
            level
        });
        state.events = state.events.slice(0, 100);
    }

    function startSimulation() {
        resetDoors();
        addEvent("Controller startup completed");
        addEvent("Door hardware capability loaded", "I/O module");
        addEvent("RS-485 bus initialized", "RS-485");
        addEvent("Interlock rules loaded", "Configuration");
    }

    function getDoorName(id) {
        return state.cfg.names[id - 1] || "Door " + id;
    }

    // A linked door is blocked while another door is open or in release delay.
    function isInterlocked(id) {
        return state.cfg.pairs.some(pair => {
            const [a, b] = pair.split("-").map(Number);
            const other = a === id ? b : b === id ? a : 0;
            return Boolean(other && (state.doors[other - 1]?.open || state.releaseLocks[other]));
        });
    }

    function getDoorStatus(door) {
        if (door.open) return "Unlocked";
        if (isInterlocked(door.id)) return "Interlocked";
        if (state.releaseLocks[door.id]) return "Delay active";
        return "Locked";
    }

    function requestDoor(id, onDelayComplete) {
        const door = state.doors[id - 1];
        if (!door) return null;

        // A second click closes the simulated door and begins release delay.
        if (door.open) {
            door.open = false;
            const delay = state.cfg.delay;
            if (delay > 0) {
                state.releaseLocks[id] = true;
                clearTimeout(state.releaseTimers[id]);
                state.releaseTimers[id] = setTimeout(() => {
                    delete state.releaseLocks[id];
                    delete state.releaseTimers[id];
                    onDelayComplete?.();
                }, delay * 1000);
            }
            addEvent("Door " + id + " closed", "Door " + id, "Success");
            return "Door " + id + " closed. Release delay active for " + delay + " s.";
        }

        if (isInterlocked(id) || state.releaseLocks[id]) {
            addEvent("Door " + id + " request blocked by interlock or delay", "Door " + id, "Warning");
            return "Request denied: interlock or release delay is active.";
        }

        door.open = true;
        addEvent("Door " + id + " request granted (simulated)", "Door " + id, "Success");
        return "Simulated request granted for Door " + id + ".";
    }

    function canChangeInterlocks() {
        return !state.doors.some(door => door.open) &&
               Object.keys(state.releaseLocks).length === 0;
    }

    function updateSettings(changes) {
        Object.assign(state.cfg, changes);
    }

    // In firmware mode, the count would be read from the hardware capabilities API.
    function setDemoCapacity(count) {
        if (!I.config.doorCapacities.includes(count)) return false;
        state.cfg.count = count;
        state.cfg.names = Array.from({ length: count }, (_, i) =>
            state.cfg.names[i] || "Door " + (i + 1)
        );
        state.cfg.pairs = state.cfg.pairs.filter(pair =>
            pair.split("-").every(id => Number(id) <= count)
        );
        resetDoors();
        return true;
    }

    function runSerialDiagnostic() {
        addEvent("Simulated RS-485 diagnostic completed", "RS-485", "Success");
        return "Demo diagnostic recorded. No actual RS-485 packet sent.";
    }

    function clearEvents() {
        state.events = [];
    }

    function restoreDefaults() {
        I.storage.restoreDefaults();
        resetDoors();
        clearEvents();
        addEvent("Demo configuration restored");
        I.storage.save();
    }

    I.services.device = {
        startSimulation, resetDoors, addEvent, getDoorName, isInterlocked,
        getDoorStatus, requestDoor, canChangeInterlocks, updateSettings,
        setDemoCapacity, runSerialDiagnostic, clearEvents, restoreDefaults
    };
})();
