# Interlock Control Console — structured frontend source

An organized version of the original Renesas RA8M1 frontend prototype.
The original visual design and demo features have been retained. The code is
written using plain HTML, CSS and JavaScript; no build tools or third-party
frontend frameworks are required.

## Open and edit

1. Extract the ZIP archive on your Windows PC.
2. Open the **Interlock-Frontend-Structured** folder in VS Code.
3. Open **index.html** in Microsoft Edge or Chrome. Keep the folder structure
   intact: the HTML loads each CSS and JavaScript file by its relative path.
4. Make edits in VS Code, save, and reload the browser.

The initial demo opens directly on the dashboard. Select **Sign out** to
preview the login screen. Initial demo credentials are `admin` / `admin123`.
Do not use actual access control credentials in this simulation.

## Project tree

```text
Interlock-Frontend-Structured/
├── index.html                       HTML entry point and script order
├── css/
│   ├── 01-theme.css                 Colours, fonts, base styles
│   ├── 02-layout.css                Sidebar, top bar, main page layout
│   ├── 03-components.css            Cards, buttons, badges, door status
│   ├── 04-forms.css                 Fields, forms, interlock matrix
│   ├── 05-feedback-login.css        Toasts, modal, login screen
│   └── 06-responsive.css            Tablet and mobile styles
├── js/
│   ├── app.js                       Main entry point, navigation, events
│   ├── core/
│   │   ├── config.js                Default configuration and demo options
│   │   ├── state.js                 Shared data and browser storage
│   │   ├── icons.js                 Original SVG icons
│   │   ├── ui.js                    Reusable HTML components
│   │   └── layout.js                Common sidebar, header, footer
│   ├── pages/
│   │   ├── dashboard.js             Overview and live simulated door cards
│   │   ├── door-settings.js         Door names and timing forms
│   │   ├── interlocking.js          Pair rules, matrix and delay
│   │   ├── network.js               IPv4 fields and validation
│   │   ├── rs485.js                 Baud rate, parity, protocol and address
│   │   ├── event-log.js             Search, filter and event log actions
│   │   ├── system.js                Device identity and hardware simulator
│   │   ├── security.js              Demo credential change form
│   │   └── login.js                 Sign-in screen
│   └── services/
│       ├── device-service.js        Simulated device data and door logic
│       ├── account-service.js       Demo login and credential logic
│       └── export-service.js        CSV and JSON downloads
└── tests/
    └── smoke-test.js                Dependency-free Node.js smoke tests
```

## Where should I change a feature?

| Requirement | File to edit | Specific area |
|---|---|---|
| Change background/sidebar colour | css/01-theme.css | :root CSS variables |
| Change width of sidebar | css/02-layout.css | .shell and .sidebar |
| Change dashboard cards or their labels | js/pages/dashboard.js | render(), doorCard() |
| Change card sizes | css/03-components.css | .metric-grid, .doors-grid |
| Change the brand name or sidebar menu | js/core/layout.js | sidebar(), tabs |
| Change login text | js/pages/login.js | render() |
| Change login colours/layout | css/05-feedback-login.css | .login-shell, .login-left, .login-right |
| Change default door count | js/core/config.js | defaults.count and doorCapacities; update names/pairs consistently |
| Change door names | js/core/config.js | defaults.names; or use Door settings in the UI |
| Change default interlock pairs | js/core/config.js | defaults.pairs |
| Change original release delay | js/core/config.js | defaults.delay (seconds) |
| Change interlock matrix | js/pages/interlocking.js | matrix(), save() |
| Change the demo door enforcement logic | js/services/device-service.js | isInterlocked(), requestDoor(), canChangeInterlocks() |
| Change default IP or gateway | js/core/config.js | defaults.ip, defaults.mask, defaults.gateway |
| Change network field layout or validation | js/pages/network.js | render(), isIPv4(), isSubnetMask(), save() |
| Add baud-rate options | js/pages/rs485.js | baudRates |
| Change event messages | js/services/device-service.js | addEvent() calls |
| Add a table filter | js/pages/event-log.js | updateFilter() |
| Change device identity fields | js/pages/system.js | render(), saveIdentity() |
| Change initial demo login | js/core/config.js | defaults.user, defaultDemoPassword |
| Change demo login validation | js/services/account-service.js | signIn(), changeCredentials() |

## Examples

### 1. Change the theme

Open css/01-theme.css. For example:

```css
:root {
    --nav: #142339;    /* sidebar */
    --blue: #175bce;   /* primary button */
    --bg: #f4f6f9;     /* page background */
}
```

Change only the required variables; retain the other existing values.

### 2. Change default release delay

Open js/core/config.js and edit:

```js
delay: 5, // seconds
```

If the browser has saved a configuration already, select System information >
Restore demo defaults (this also resets other demo settings).

### 3. Add a supported baud rate

Open js/pages/rs485.js and locate:

```js
const baudRates = ["9600", "19200", "38400", "57600", "115200"];
```

Add a value only if the intended physical reader and UART configuration support it.
This list alone does not configure actual UART hardware.

### 4. Example page module

Each page exposes a render function plus optional form/action handlers.

```js
window.Interlock.pages.example = {
    render() {
        return "<h1>Example page</h1>";
    },
    forms: {
        exampleForm(form) {
            // Validate and save demo configuration.
            return null; // null = success; string = validation error
        }
    }
};
```

To add a new page, create a script in js/pages, reference it in index.html
before core/layout.js and app.js, and add a corresponding tab entry in
js/core/layout.js. The route ID must match the page registration key.

## Architecture

```text
index.html
    |
    +-- CSS (visual styles)
    |
    +-- js/app.js (browser event routing and rendering)
          |
          +-- js/core/layout.js (common shell)
          +-- js/pages/*.js (page markup + form handlers)
                 |
                 +-- js/core/ui.js (shared UI components)
                 +-- js/core/state.js (shared demo state)
                 +-- js/services/*.js (simulation / export / account logic)
```

Scripts are normal deferred browser scripts, not ES modules. This deliberately
preserves direct opening of index.html via a Windows file URL without a local
HTTP server, an npm installation, or external libraries. All modules are
grouped beneath one window.Interlock namespace.

Page templates are readable multiline HTML inside JavaScript template literals.
The CSS stays separate. The UI uses event delegation: buttons have data-action
attributes, and app.js delegates page-specific actions to active page modules.
Each page handles its own forms to make modifications easier.

## Future integration: RA8M1 / ThreadX / NetX Duo

The current app uses a simulated device service. To integrate the real PCB,
implement a firmware-side HTTP/HTTPS API and create corresponding asynchronous
service methods, then adapt the UI to load device information and handle errors.

Proposed API paths (not implemented):

| Method | Path | Purpose |
|---|---|---|
| GET | /api/device/info | Model, firmware, hardware door capacity |
| GET | /api/doors | Door contact and relay states |
| GET | /api/interlock | Read configured rules and timings |
| POST | /api/interlock | Validate and save rules |
| POST | /api/network | Save network configuration safely |
| POST | /api/rs485 | Save serial bus configuration |
| POST | /api/login | Firmware-side authentication |
| POST | /api/password | Authorized credential change |

The embedded server must host index.html, the css/ and js/ folders, serve each
with the appropriate content type, and expose the authorized same-origin APIs.
The service methods for the current demo are synchronous; actual HTTP requests
must be asynchronous and handle communication failures.

Never rely on browser interlock logic or demo passwords for physical access
control. Production interlocking, permission checks, emergency egress, safe
network changes, and fail-safe behavior must be enforced in firmware and
validated on hardware.

## Verification

All JavaScript files passed Node syntax checks. The original CSS declarations
and rule order are preserved. The smoke-test script checks asset references,
every page's generated markup, door mutual exclusion and release delay, capacity
changes, form save methods, network validation, credential updates and reset.

If Node.js is installed, run:

```bash
node tests/smoke-test.js
```

These are automated source/simulation tests, not full browser visual regression
tests or firmware tests. Original demo limitations remain: displayed hardware
capacity, relay state, sensors, serial diagnostics and events are simulated;
unlock duration and held-open timeout are editable proposed values, not timing
enforcement in this demo. Non-credential settings persist in browser localStorage.
Credentials and live door events remain session-local.
