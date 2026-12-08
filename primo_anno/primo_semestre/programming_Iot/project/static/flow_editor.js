/**
 * Visual Flow Editor (Drawflow)
 * Requirement 3: GUI-based Drag-and-Drop Editor for composing Atlas IoT Applications
 */

let flowEditor = null;

function initFlowEditor() {
    const container = document.getElementById('drawflow-container');
    if (!container) return;

    flowEditor = new Drawflow(container);
    flowEditor.reroute = true;
    flowEditor.start();
}

/**
 * Adds a Sensor node to the canvas (outputs measured value)
 */
function addSensorNode(serviceName = "Read_Distance") {
    if (!flowEditor) initFlowEditor();
    const html = `
        <div class="node-card sensor">
            <span class="badge bg-light text-primary">Sensor</span>
            <div class="node-title">${serviceName}</div>
            <small>Outputs: distance (cm)</small>
        </div>
    `;
    flowEditor.addNode('sensor', 0, 1, 100, 160, 'node-sensor', { service: serviceName }, html, false);
}

/**
 * Adds a Condition-based Relationship node (<, <=, >, >=, ==)
 */
function addConditionNode(operator = "<", threshold = 10.0) {
    if (!flowEditor) initFlowEditor();
    const html = `
        <div class="node-card condition">
            <span class="badge bg-light text-warning">Condition</span>
            <div class="node-title">Distance ${operator} ${threshold} cm</div>
            <small>Out 1 = TRUE &nbsp;|&nbsp; Out 2 = FALSE</small>
        </div>
    `;
    flowEditor.addNode('condition', 1, 2, 380, 160, 'node-condition', { op: operator, threshold: parseFloat(threshold) }, html, false);
}

/**
 * Adds an Actuator node (Set LEDs or Turn Off)
 */
function addActuatorNode(serviceName = "Set_Red_LED", colorClass = "red", argVal = 1) {
    if (!flowEditor) initFlowEditor();
    const isOff = (serviceName === "Turn_Off_LEDs");
    const label = isOff ? serviceName : `${serviceName}(${argVal})`;
    const html = `
        <div class="node-card actuator ${colorClass}">
            <span class="badge bg-light text-dark">Actuator</span>
            <div class="node-title">${label}</div>
            <small>${isOff ? 'Turn off all LEDs' : 'State: ' + argVal}</small>
        </div>
    `;
    flowEditor.addNode('actuator', 1, 0, 700, 160, `node-actuator ${colorClass}`, { service: serviceName, arg: argVal }, html, false);
}

/**
 * Clears the canvas
 */
function clearFlowEditor() {
    if (flowEditor) {
        flowEditor.clear();
    }
}

/**
 * Exports Drawflow nodes into structured .iot format rules
 */
function exportFlowData() {
    if (!flowEditor) return null;
    const rawExport = flowEditor.export();
    const nodes = rawExport.drawflow?.Home?.data || {};

    const rules = [];

    // Find condition nodes and connect inputs/outputs
    Object.values(nodes).forEach(node => {
        if (node.name === 'condition') {
            const condData = node.data || {};
            const op = condData.op || '<';
            const thresh = condData.threshold || 10.0;

            // Output 1 = TRUE branch
            let trueAction = "Set_Red_LED(1)";
            const out1Conn = node.outputs?.output_1?.connections || [];
            if (out1Conn.length > 0) {
                const targetNode = nodes[out1Conn[0].node];
                if (targetNode?.data?.service) {
                    trueAction = `${targetNode.data.service}(${targetNode.data.arg ?? 1})`;
                }
            }

            // Output 2 = FALSE branch
            let falseAction = "Set_Green_LED(1)";
            const out2Conn = node.outputs?.output_2?.connections || [];
            if (out2Conn.length > 0) {
                const targetNode = nodes[out2Conn[0].node];
                if (targetNode?.data?.service) {
                    falseAction = `${targetNode.data.service}(${targetNode.data.arg ?? 1})`;
                }
            }

            rules.push({
                type: "condition",
                sensor: "Read_Distance",
                operator: op,
                threshold: thresh,
                do_action: trueAction,
                else_action: falseAction
            });
        }
    });

    // Default fallback rule if canvas is empty
    if (rules.length === 0) {
        rules.push({
            type: "condition",
            sensor: "Read_Distance",
            operator: "<",
            threshold: 10.0,
            do_action: "Set_Red_LED(1)",
            else_action: "Set_Green_LED(1)"
        });
    }

    return {
        topology: rawExport,
        rules: rules
    };
}

/**
 * Imports saved Drawflow topology onto canvas
 */
function importFlowData(topology) {
    if (!flowEditor) initFlowEditor();
    flowEditor.clear();
    if (topology && topology.drawflow) {
        flowEditor.import(topology);
    }
}
