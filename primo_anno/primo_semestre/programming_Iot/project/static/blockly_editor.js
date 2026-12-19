/**
 * Google Blockly Integration for Atlas IoT IDE
 * Requirement 3: GUI-based Drag-and-Drop Editor using Google Blockly
 */

let blocklyWorkspace = null;

// 1. Define Custom Atlas IoT Blocks
function defineAtlasBlocks() {
    if (typeof Blockly === 'undefined') return;

    Blockly.common.defineBlocksWithJsonArray([
        // Sensor Block: Read_Distance
        {
            "type": "iot_read_distance",
            "message0": "Read Distance from %1 (cm)",
            "args0": [
                {
                    "type": "field_dropdown",
                    "name": "THING",
                    "options": [["RPi_1", "RPi_1"]]
                }
            ],
            "output": "Number",
            "colour": 210, // Blue
            "tooltip": "Reads distance in cm from ultrasonic HC-SR04 sensor"
        },

        // Actuator Block: Set_LED
        {
            "type": "iot_set_led",
            "message0": "Set %1 LED on %2 to %3",
            "args0": [
                {
                    "type": "field_dropdown",
                    "name": "COLOR",
                    "options": [
                        ["Red", "Set_Red_LED"],
                        ["Yellow", "Set_Yellow_LED"],
                        ["Green", "Set_Green_LED"]
                    ]
                },
                {
                    "type": "field_dropdown",
                    "name": "THING",
                    "options": [["RPi_1", "RPi_1"]]
                },
                {
                    "type": "field_dropdown",
                    "name": "STATE",
                    "options": [
                        ["ON", "1"],
                        ["OFF", "0"]
                    ]
                }
            ],
            "previousStatement": null,
            "nextStatement": null,
            "colour": 0, // Red
            "tooltip": "Turns on or off a traffic light LED (GPIO 21, 20, 16)"
        },

        // Actuator Block: Turn_Off_LEDs
        {
            "type": "iot_turn_off_all",
            "message0": "Turn Off All LEDs on %1",
            "args0": [
                {
                    "type": "field_dropdown",
                    "name": "THING",
                    "options": [["RPi_1", "RPi_1"]]
                }
            ],
            "previousStatement": null,
            "nextStatement": null,
            "colour": 200, // Slate/Gray
            "tooltip": "Turns off all traffic light LEDs simultaneously"
        },

        // Actuator Block: Boot_Diagnostics
        {
            "type": "iot_boot_diagnostics",
            "message0": "Run Boot Diagnostics on %1",
            "args0": [
                {
                    "type": "field_dropdown",
                    "name": "THING",
                    "options": [["RPi_1", "RPi_1"]]
                }
            ],
            "previousStatement": null,
            "nextStatement": null,
            "colour": 280, // Purple
            "tooltip": "Runs the sequential hardware self-test diagnostic"
        }
    ]);
}

// 2. Initialize the Blockly Workspace
function initBlocklyEditor() {
    const container = document.getElementById('blockly-container');
    if (!container || typeof Blockly === 'undefined') return;

    defineAtlasBlocks();

    const toolbox = {
        "kind": "categoryToolbox",
        "contents": [
            {
                "kind": "category",
                "name": "Logic & Conditions",
                "colour": "%{BKY_LOGIC_HUE}",
                "contents": [
                    { "kind": "block", "type": "controls_if" },
                    { "kind": "block", "type": "logic_compare" },
                    { "kind": "block", "type": "math_number", "fields": { "NUM": 10 } }
                ]
            },
            {
                "kind": "category",
                "name": "IoT Sensors",
                "colour": "210",
                "contents": [
                    { "kind": "block", "type": "iot_read_distance" }
                ]
            },
            {
                "kind": "category",
                "name": "IoT Actuators",
                "colour": "0",
                "contents": [
                    { "kind": "block", "type": "iot_set_led" },
                    { "kind": "block", "type": "iot_turn_off_all" },
                    { "kind": "block", "type": "iot_boot_diagnostics" }
                ]
            }
        ]
    };

    blocklyWorkspace = Blockly.inject('blockly-container', {
        toolbox: toolbox,
        trashcan: true,
        scrollbars: true,
        zoom: {
            controls: true,
            wheel: true,
            startScale: 1.0,
            maxScale: 2.0,
            minScale: 0.5,
            scaleSpeed: 1.2
        },
        grid: {
            spacing: 20,
            length: 3,
            colour: '#ccc',
            snap: true
        }
    });

    // Load default starter program if workspace is empty
    loadDefaultDemoBlocks();

    // Listen to changes to keep text editor in sync
    blocklyWorkspace.addChangeListener(onBlocklyChange);
}

function loadDefaultDemoBlocks() {
    if (!blocklyWorkspace) return;
    const defaultState = {
        "blocks": {
            "languageVersion": 0,
            "blocks": [
                {
                    "type": "controls_if",
                    "x": 60,
                    "y": 60,
                    "extraState": { "hasElse": true },
                    "inputs": {
                        "IF0": {
                            "block": {
                                "type": "logic_compare",
                                "fields": { "OP": "LT" },
                                "inputs": {
                                    "A": { "block": { "type": "iot_read_distance", "fields": { "THING": "RPi_1" } } },
                                    "B": { "block": { "type": "math_number", "fields": { "NUM": 10 } } }
                                }
                            }
                        },
                        "DO0": {
                            "block": {
                                "type": "iot_set_led",
                                "fields": { "COLOR": "Set_Red_LED", "THING": "RPi_1", "STATE": "1" }
                            }
                        },
                        "ELSE": {
                            "block": {
                                "type": "iot_set_led",
                                "fields": { "COLOR": "Set_Green_LED", "THING": "RPi_1", "STATE": "1" }
                            }
                        }
                    }
                }
            ]
        }
    };
    try {
        Blockly.serialization.workspaces.load(defaultState, blocklyWorkspace);
    } catch (e) {
        console.warn("[Blockly] Failed to load default demo blocks:", e);
    }
}

function onBlocklyChange(event) {
    if (event.isUiEvent) return;
    const rules = parseBlocklyRules();
    if (codeMirrorInstance && rules.textRule) {
        // Sync code editor without triggering infinite loops
        if (codeMirrorInstance.getValue() !== rules.textRule) {
            codeMirrorInstance.setValue(rules.textRule);
        }
    }
}

function clearBlocklyEditor() {
    if (blocklyWorkspace) {
        blocklyWorkspace.clear();
    }
}

/**
 * Parses blocks into backend-executable rules and DSL text
 */
function parseBlocklyRules() {
    if (!blocklyWorkspace) {
        return {
            rules: [],
            textRule: "IF RPi_1.Read_Distance() < 10 DO RPi_1.Set_Red_LED(1) ELSE DO RPi_1.Set_Green_LED(1)"
        };
    }

    const topBlocks = blocklyWorkspace.getTopBlocks(true);
    const rules = [];
    let textRule = "";

    topBlocks.forEach(block => {
        // Condition-based block: controls_if
        if (block.type === 'controls_if') {
            const ifBlock = block.getInputTargetBlock('IF0');
            let op = '<';
            let thresh = 10.0;
            let sensorName = 'Read_Distance';
            let thingId = 'RPi_1';

            if (ifBlock && ifBlock.type === 'logic_compare') {
                const opField = ifBlock.getFieldValue('OP');
                if (opField === 'LT') op = '<';
                else if (opField === 'LTE') op = '<=';
                else if (opField === 'GT') op = '>';
                else if (opField === 'GTE') op = '>=';
                else if (opField === 'EQ') op = '==';
                else if (opField === 'NEQ') op = '!=';

                const aBlock = ifBlock.getInputTargetBlock('A');
                if (aBlock) {
                    if (aBlock.type === 'iot_read_distance') {
                        sensorName = 'Read_Distance';
                        thingId = aBlock.getFieldValue('THING') || 'RPi_1';
                    } else if (aBlock.type.startsWith('iot_dyn_')) {
                        sensorName = aBlock.dataServiceName || aBlock.type.replace(/^iot_dyn_[^_]+_/, '');
                        thingId = aBlock.dataThingId || 'RPi_1';
                    }
                }

                const bBlock = ifBlock.getInputTargetBlock('B');
                if (bBlock && bBlock.type === 'math_number') {
                    thresh = parseFloat(bBlock.getFieldValue('NUM')) || 10.0;
                }
            }

            // Extract DO statement
            const doBlock = block.getInputTargetBlock('DO0');
            let doAction = "Set_Red_LED(1)";
            if (doBlock) {
                doAction = getBlockActionString(doBlock);
            }

            // Extract ELSE statement
            const elseBlock = block.getInputTargetBlock('ELSE');
            let elseAction = "Set_Green_LED(1)";
            if (elseBlock) {
                elseAction = getBlockActionString(elseBlock);
            }

            rules.push({
                type: "condition",
                thing_id: thingId,
                sensor: sensorName,
                operator: op,
                threshold: thresh,
                do_action: doAction,
                else_action: elseAction
            });

            textRule = `IF ${thingId}.${sensorName}() ${op} ${thresh} DO ${thingId}.${doAction} ELSE DO ${thingId}.${elseAction}`;
        }
        // Order-based block sequence (stacked action blocks)
        else {
            let current = block;
            const steps = [];
            while (current) {
                steps.push(getBlockActionString(current));
                current = current.getNextBlock();
            }
            if (steps.length > 1) {
                rules.push({
                    type: "order",
                    step1: steps[0],
                    step2: steps[1]
                });
                textRule = `RUN RPi_1.${steps[0]} THEN RPi_1.${steps[1]}`;
            } else if (steps.length === 1) {
                textRule = `CALL RPi_1.${steps[0]}`;
            }
        }
    });

    if (rules.length === 0) {
        rules.push({
            type: "condition",
            thing_id: "RPi_1",
            sensor: "Read_Distance",
            operator: "<",
            threshold: 10.0,
            do_action: "Set_Red_LED(1)",
            else_action: "Set_Green_LED(1)"
        });
        textRule = "IF RPi_1.Read_Distance() < 10 DO RPi_1.Set_Red_LED(1) ELSE DO RPi_1.Set_Green_LED(1)";
    }

    return { rules, textRule };
}

function getBlockActionString(block) {
    if (!block) return "Set_Red_LED(1)";
    if (block.type === 'iot_set_led') {
        const color = block.getFieldValue('COLOR') || 'Set_Red_LED';
        const state = block.getFieldValue('STATE') || '1';
        return `${color}(${state})`;
    } else if (block.type === 'iot_turn_off_all') {
        return "Turn_Off_LEDs()";
    } else if (block.type === 'iot_boot_diagnostics') {
        return "Boot_Diagnostics()";
    } else if (block.type.startsWith('iot_dyn_')) {
        const sName = block.dataServiceName || block.type.replace(/^iot_dyn_[^_]+_/, '');
        const paramField = block.getField('PARAM');
        const paramVal = paramField ? paramField.getText() : '';
        return paramVal !== '' ? `${sName}(${paramVal})` : `${sName}()`;
    }
    return "Turn_Off_LEDs()";
}

let lastServicesSignature = "";

/**
 * Dynamically updates Blockly toolbox when new Things and Services register via Atlas tweets
 */
function updateBlocklyServices(things, services) {
    if (!blocklyWorkspace || typeof Blockly === 'undefined' || !services) return;

    const signature = JSON.stringify((things || []).map(t => t.thing_id)) + "_" +
                      JSON.stringify(services.map(s => (s.thing_id || '') + (s.name || '') + (s.category || '')));
    if (signature === lastServicesSignature) return;
    lastServicesSignature = signature;

    const sensorBlocks = [
        { "kind": "block", "type": "iot_read_distance" }
    ];

    const actuatorBlocks = [
        { "kind": "block", "type": "iot_set_led" },
        { "kind": "block", "type": "iot_turn_off_all" },
        { "kind": "block", "type": "iot_boot_diagnostics" }
    ];

    const standardNames = ['Read_Distance', 'Set_Red_LED', 'Set_Yellow_LED', 'Set_Green_LED', 'Turn_Off_LEDs', 'Boot_Diagnostics'];

    services.forEach(svc => {
        const sName = svc.name;
        const tId = svc.thing_id || 'RPi_1';
        const isCustom = !standardNames.includes(sName);

        if (isCustom) {
            const blockType = `iot_dyn_${tId}_${sName}`.replace(/[^a-zA-Z0-9_]/g, '_');
            const isSensor = (svc.category === 'Sensor' || svc.type === 'Report');

            if (!Blockly.Blocks[blockType]) {
                if (isSensor) {
                    Blockly.common.defineBlocksWithJsonArray([{
                        "type": blockType,
                        "message0": `${sName} from ${tId} (%1)`,
                        "args0": [
                            {
                                "type": "field_label",
                                "name": "UNIT",
                                "text": svc.output_desc || "val"
                            }
                        ],
                        "output": "Number",
                        "colour": 210,
                        "tooltip": `${svc.description || sName} on ${tId}`
                    }]);
                } else {
                    const args = [];
                    let msg = `${sName} on ${tId}`;
                    if (svc.num_inputs > 0) {
                        msg += " with param %1";
                        args.push({
                            "type": "field_input",
                            "name": "PARAM",
                            "text": "1"
                        });
                    }
                    Blockly.common.defineBlocksWithJsonArray([{
                        "type": blockType,
                        "message0": msg,
                        "args0": args.length > 0 ? args : undefined,
                        "previousStatement": null,
                        "nextStatement": null,
                        "colour": 120,
                        "tooltip": `${svc.description || sName} on ${tId}`
                    }]);
                }

                // Tag block prototype with metadata
                if (Blockly.Blocks[blockType]) {
                    Blockly.Blocks[blockType].dataThingId = tId;
                    Blockly.Blocks[blockType].dataServiceName = sName;
                    Blockly.Blocks[blockType].dataCategory = svc.category;
                }
            }

            if (isSensor) {
                sensorBlocks.push({ "kind": "block", "type": blockType });
            } else {
                actuatorBlocks.push({ "kind": "block", "type": blockType });
            }
        }
    });

    const newToolbox = {
        "kind": "categoryToolbox",
        "contents": [
            {
                "kind": "category",
                "name": "Logic & Conditions",
                "colour": "%{BKY_LOGIC_HUE}",
                "contents": [
                    { "kind": "block", "type": "controls_if" },
                    { "kind": "block", "type": "logic_compare" },
                    { "kind": "block", "type": "math_number", "fields": { "NUM": 10 } }
                ]
            },
            {
                "kind": "category",
                "name": "IoT Sensors",
                "colour": "210",
                "contents": sensorBlocks
            },
            {
                "kind": "category",
                "name": "IoT Actuators",
                "colour": "0",
                "contents": actuatorBlocks
            }
        ]
    };

    try {
        blocklyWorkspace.updateToolbox(newToolbox);
    } catch (e) {
        console.warn("[Blockly] Dynamic toolbox update warning:", e);
    }
}

/**
 * Export Blockly state into .iot JSON format
 */
function exportBlocklyData() {
    if (!blocklyWorkspace) return null;
    const blocklyState = Blockly.serialization.workspaces.save(blocklyWorkspace);
    const parsed = parseBlocklyRules();
    return {
        blocklyState: blocklyState,
        rules: parsed.rules,
        textRule: parsed.textRule
    };
}

/**
 * Import Blockly state from .iot JSON file
 */
function importBlocklyData(state) {
    if (!blocklyWorkspace) initBlocklyEditor();
    if (blocklyWorkspace && state) {
        blocklyWorkspace.clear();
        try {
            Blockly.serialization.workspaces.load(state, blocklyWorkspace);
        } catch (e) {
            console.warn("[Blockly] Failed to deserialize state:", e);
        }
    }
}
