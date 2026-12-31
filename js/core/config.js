/**
 * CONFIGURATION CONSTANTS
 * Change initial simulation values here. This is not physical hardware detection.
 */
"use strict";

window.Interlock = {
    config: {
        storageKey: "interlock-demo-v1",
        doorCapacities: [2, 4, 8],
        defaultDemoPassword: "admin123",
        defaults: {
            count: 4,
            names: ["Main Entrance", "Airlock Inner", "Lab Entry", "Lab Exit"],
            pairs: ["1-2", "3-4"],
            delay: 5,      // Release/interlock delay in seconds
            unlock: 3,     // Proposed unlock duration in seconds
            forced: 30,    // Proposed door-held-open timeout in seconds
            ip: "192.168.1.100",
            mask: "255.255.255.0",
            gateway: "192.168.1.1",
            dhcp: false,
            baud: "9600",
            parity: "None",
            stop: "1",
            address: 1,
            protocol: "Vendor protocol",
            deviceName: "Interlock Gateway",
            user: "admin",
            timezone: "Asia/Kolkata"
        }
    },
    pages: {},
    services: {}
};
