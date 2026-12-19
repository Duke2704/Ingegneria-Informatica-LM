/**
 * Atlas IoT Application IDE - Main Frontend Controller (Blockly Edition)
 * Integrates: Discovery, Tabs, CodeMirror, Google Blockly, App Manager & Runtime Status
 */

let codeMirrorInstance = null;
let currentLoadedApp = null;
let statusPollingInterval = null;

window.addEventListener('load', () => {
    // 1. Initialize CodeMirror Editor
    const textArea = document.getElementById('code-editor-textarea');
    if (textArea && typeof CodeMirror !== 'undefined') {
        codeMirrorInstance = CodeMirror.fromTextArea(textArea, {
            lineNumbers: true,
            mode: "javascript",
            theme: "dracula",
            tabSize: 2,
            lineWrapping: true
        });
    }

    // 2. Initialize Google Blockly Visual Workspace
    initBlocklyEditor();

    // 3. Initial Data Fetch & Polling
    fetchSpaceMeta();
    fetchSavedApps();
    setInterval(fetchSpaceMeta, 4000);

    // 4. Start Status Panel Polling (Bottom Bar)
    statusPollingInterval = setInterval(fetchRuntimeStatus, 500);

    // 5. Setup Tab event listeners to resize Blockly workspace when tab becomes active
    const appsTabBtn = document.getElementById('tab-apps-btn');
    if (appsTabBtn) {
        appsTabBtn.addEventListener('shown.bs.tab', () => {
            if (blocklyWorkspace && typeof Blockly !== 'undefined') {
                Blockly.svgResize(blocklyWorkspace);
            }
        });
    }

    const blocklyPillBtn = document.getElementById('mode-blockly-tab');
    if (blocklyPillBtn) {
        blocklyPillBtn.addEventListener('shown.bs.tab', () => {
            if (blocklyWorkspace && typeof Blockly !== 'undefined') {
                Blockly.svgResize(blocklyWorkspace);
            }
        });
    }
});

// ============================================================================
// REQUIREMENT 1 & 2: SPACE DISCOVERY & TABS POPULATION
// ============================================================================
function fetchSpaceMeta() {
    fetch('/api/space')
        .then(res => res.json())
        .then(data => {
            // Update Meta Chips in Header
            document.getElementById('meta-ide-address').textContent = data.meta.ide_address;
            document.getElementById('meta-space-id').textContent = data.meta.space_id;
            document.getElementById('meta-things-count').textContent = data.meta.thing_count;
            document.getElementById('meta-services-count').textContent = data.meta.service_count;

            // Update Things Tab
            renderThings(data.things);

            // Update Services Tab (alphabetical A-Z)
            renderServices(data.services);

            // Update Relationships View (Cards Flow)
            updateRelationshipsView(data.services, data.relationships);

            // Update Blockly Toolbox with newly discovered Services & Things!
            if (typeof updateBlocklyServices === 'function') {
                updateBlocklyServices(data.things, data.services);
            }
        })
        .catch(err => console.warn('[Discovery Error]', err));
}

function renderThings(things) {
    const container = document.getElementById('things-cards-container');
    if (!container) return;

    if (!things || things.length === 0) {
        container.innerHTML = '<div class="col-12 text-muted">No Atlas Things discovered yet. Listening to tweets...</div>';
        return;
    }

    container.innerHTML = things.map(t => `
        <div class="col-md-6 mb-3">
            <div class="ide-card p-3">
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <h5 class="mb-0 text-primary"><b>${t.thing_id}</b> (${t.name})</h5>
                    <span class="badge ${t.status === 'online' ? 'bg-success' : 'bg-secondary'}">${t.status.toUpperCase()}</span>
                </div>
                <table class="table table-sm table-borderless mb-0 small">
                    <tr><th style="width: 130px;">IP Address:</th><td><code>${t.ip_address}:${t.tcp_port}</code></td></tr>
                    <tr><th>OS Platform:</th><td>${t.os}</td></tr>
                    <tr><th>Model / Vendor:</th><td>${t.model || 'Generic RPi'} (${t.vendor || 'Atlas Thing'})</td></tr>
                    <tr><th>Space SSID:</th><td><span class="badge bg-light text-dark">${t.space_id}</span></td></tr>
                    <tr><th>Last Tweet Seen:</th><td>${t.last_seen || 'Just now'}</td></tr>
                </table>
            </div>
        </div>
    `).join('');
}

function renderServices(services) {
    const tbody = document.getElementById('services-table-body');
    if (!tbody) return;

    if (!services || services.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-muted">No services announced.</td></tr>';
        return;
    }

    tbody.innerHTML = services.map(s => `
        <tr>
            <td><span class="badge bg-secondary">${s.thing_id}</span></td>
            <td><b>${s.name}</b></td>
            <td>
                <span class="badge ${s.category === 'Sensor' ? 'bg-info text-dark' : 'bg-primary'}">
                    ${s.category}
                </span>
            </td>
            <td><small>${s.inputs}</small></td>
            <td><code>${s.output_type}</code></td>
            <td><small class="text-muted">${s.description}</small></td>
            <td>
                <button class="btn btn-outline-primary btn-sm py-0 px-2" onclick="testServiceCall('${s.name}')">
                    Test
                </button>
            </td>
        </tr>
    `).join('');
}

function testServiceCall(serviceName) {
    fetch('/api/service_call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ service: serviceName, inputs: "()" })
    })
    .then(res => res.json())
    .then(data => {
        alert(`Service Call '${serviceName}':\n${JSON.stringify(data, null, 2)}`);
    })
    .catch(err => alert(`Error testing service: ${err.message}`));
}

// ============================================================================
// REQUIREMENT 3 & 4: IOT APPLICATION MANAGER & EDITOR (CRUD + .iot FILES)
// ============================================================================
function fetchSavedApps() {
    fetch('/api/apps')
        .then(res => res.json())
        .then(data => {
            const listContainer = document.getElementById('saved-apps-list');
            if (!listContainer) return;

            document.getElementById('working-dir-display').textContent = data.working_dir;

            if (!data.apps || data.apps.length === 0) {
                listContainer.innerHTML = '<div class="text-muted p-2">No saved applications found in Atlas working directory.</div>';
                return;
            }

            listContainer.innerHTML = data.apps.map(app => `
                <div class="app-item d-flex justify-content-between align-items-center ${currentLoadedApp === app.filename ? 'selected' : ''}"
                     ondblclick="loadAppFile('${app.filename}')"
                     onclick="selectAppItem(this, '${app.filename}')">
                    <div>
                        <div class="fw-bold text-dark">📄 ${app.filename}</div>
                        <div class="small text-muted">${app.description}</div>
                    </div>
                    <div>
                        <button class="btn btn-sm btn-outline-primary me-1" onclick="event.stopPropagation(); loadAppFile('${app.filename}')">Load</button>
                        <button class="btn btn-sm btn-outline-danger" onclick="event.stopPropagation(); deleteAppFile('${app.filename}')">Delete</button>
                    </div>
                </div>
            `).join('');
        });
}

function selectAppItem(el, filename) {
    document.querySelectorAll('.app-item').forEach(i => i.classList.remove('selected'));
    el.classList.add('selected');
    currentLoadedApp = filename;
}

function loadAppFile(filename) {
    fetch(`/api/apps/load?name=${encodeURIComponent(filename)}`)
        .then(res => res.json())
        .then(res => {
            if (res.status !== 'ok') {
                alert(`Error loading app: ${res.message}`);
                return;
            }
            const app = res.app;
            currentLoadedApp = filename;
            document.getElementById('current-app-title').textContent = `${filename}`;

            // 1. Load into Blockly Workspace
            if (app.blocklyState) {
                importBlocklyData(app.blocklyState);
            }

            // 2. Load into CodeMirror
            if (codeMirrorInstance && app.textRule) {
                codeMirrorInstance.setValue(app.textRule);
            }

            fetchSavedApps();
            alert(`App '${filename}' loaded successfully into Blockly!`);
        });
}

function saveCurrentApp() {
    let name = prompt("Enter App Name (extension .iot will be automatically added if omitted):", currentLoadedApp ? currentLoadedApp.replace('.iot', '') : 'my_iot_app');
    if (!name || name.trim() === '') return;

    name = name.trim();
    if (!name.endsWith('.iot')) {
        name = `${name}.iot`;
    }

    const blocklyExport = exportBlocklyData();
    const textRule = blocklyExport.textRule || (codeMirrorInstance ? codeMirrorInstance.getValue().trim() : "");

    const payload = {
        name: name.replace('.iot', ''),
        description: prompt("Brief application description:", "Blockly composed Atlas IoT application") || "Atlas IoT App",
        createdAt: new Date().toISOString(),
        textRule: textRule,
        rules: blocklyExport.rules,
        blocklyState: blocklyExport.blocklyState
    };

    fetch('/api/apps/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name, data: payload })
    })
    .then(res => res.json())
    .then(res => {
        if (res.status === 'ok') {
            currentLoadedApp = res.filename;
            document.getElementById('current-app-title').textContent = res.filename;
            fetchSavedApps();
            alert(`Application saved successfully as '${res.filename}'!`);
        } else {
            alert(`Failed to save: ${res.message}`);
        }
    });
}

function deleteAppFile(filename) {
    if (!confirm(`Are you sure you want to permanently delete '${filename}'?`)) return;

    fetch('/api/apps/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: filename })
    })
    .then(res => res.json())
    .then(res => {
        if (res.status === 'ok') {
            if (currentLoadedApp === filename) {
                currentLoadedApp = null;
                document.getElementById('current-app-title').textContent = "Untitled Application";
                clearBlocklyEditor();
            }
            fetchSavedApps();
        } else {
            alert(`Error deleting: ${res.message}`);
        }
    });
}

function startNewApp() {
    currentLoadedApp = null;
    document.getElementById('current-app-title').textContent = "New IoT Application (.iot)";
    clearBlocklyEditor();
    if (codeMirrorInstance) {
        codeMirrorInstance.setValue("");
    }
}

// ============================================================================
// REQUIREMENT 4: RUNTIME LIFECYCLE (ACTIVATE, STOP & STATUS PANEL)
// ============================================================================
function activateSelectedApp() {
    let appName = currentLoadedApp;
    let appData = null;

    if (!appName) {
        const blocklyData = exportBlocklyData();
        appName = "unsaved_blockly_app";
        appData = {
            name: appName,
            rules: blocklyData.rules
        };
    }

    fetch('/api/apps/activate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: appName, app_data: appData })
    })
    .then(res => res.json())
    .then(res => {
        if (res.status === 'ok') {
            document.getElementById('btn-activate-app').disabled = true;
            document.getElementById('btn-stop-app').disabled = false;
        } else {
            alert(`Activation failed: ${res.message}`);
        }
    });
}

function stopRunningApp() {
    fetch('/api/apps/stop', { method: 'POST' })
        .then(res => res.json())
        .then(() => {
            document.getElementById('btn-activate-app').disabled = false;
            document.getElementById('btn-stop-app').disabled = true;
        });
}

function fetchRuntimeStatus() {
    fetch('/api/status')
        .then(res => res.json())
        .then(status => {
            const badge = document.getElementById('status-app-badge');
            const nameEl = document.getElementById('status-app-name');
            const timeEl = document.getElementById('status-app-time');
            const valEl = document.getElementById('status-sensor-val');
            const btnActivate = document.getElementById('btn-activate-app');
            const btnStop = document.getElementById('btn-stop-app');

            if (status.status === 'ACTIVE') {
                badge.className = "badge bg-success ms-2 pulse-badge";
                badge.textContent = "ACTIVE";
                nameEl.textContent = status.active_app || "App Running";
                timeEl.textContent = `Started: ${status.start_time}`;
                if (btnActivate) btnActivate.disabled = true;
                if (btnStop) btnStop.disabled = false;
            } else if (status.status === 'STOPPED') {
                badge.className = "badge bg-warning text-dark ms-2";
                badge.textContent = "STOPPED";
                nameEl.textContent = status.active_app || "None";
                timeEl.textContent = status.start_time ? `Ended: ${status.start_time}` : "";
                if (btnActivate) btnActivate.disabled = false;
                if (btnStop) btnStop.disabled = true;
            } else {
                badge.className = "badge bg-secondary ms-2";
                badge.textContent = "INACTIVE";
                nameEl.textContent = "No app running";
                timeEl.textContent = "";
                if (btnActivate) btnActivate.disabled = false;
                if (btnStop) btnStop.disabled = true;
            }

            // Update live distance display
            if (status.sensor_value !== null && status.sensor_value !== undefined) {
                valEl.textContent = `${Number(status.sensor_value).toFixed(1)} cm`;
            } else {
                valEl.textContent = "-- cm";
            }

            // Update live LED virtual indicators
            const leds = status.led_states || {};
            setLedIndicator('led-indicator-red', leds.red);
            setLedIndicator('led-indicator-yellow', leds.yellow);
            setLedIndicator('led-indicator-green', leds.green);

            // Update Execution Logs in modal
            const logBox = document.getElementById('runtime-logs-box');
            if (logBox && status.recent_logs) {
                logBox.textContent = status.recent_logs.join('\n');
            }
        })
        .catch(() => {});
}

function setLedIndicator(id, active) {
    const el = document.getElementById(id);
    if (!el) return;
    if (active) {
        el.classList.add('active');
    } else {
        el.classList.remove('active');
    }
}
