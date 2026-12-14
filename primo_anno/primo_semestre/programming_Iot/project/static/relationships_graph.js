/**
 * Relationships Graph Visualizer (vis-network)
 * Requirement 2: Graphically presents all relationships (Order-based & Condition-based)
 */

let networkInstance = null;
let graphNodes = null;
let graphEdges = null;

function initRelationshipsGraph() {
    const container = document.getElementById('relationships-network');
    if (!container) return;

    graphNodes = new vis.DataSet([]);
    graphEdges = new vis.DataSet([]);

    const data = { nodes: graphNodes, edges: graphEdges };

    const options = {
        nodes: {
            shape: 'box',
            margin: 12,
            borderRadius: 6,
            shadow: true,
            font: { face: 'Segoe UI', size: 14 }
        },
        edges: {
            width: 2,
            shadow: true,
            smooth: { type: 'cubicBezier', roundness: 0.4 }
        },
        physics: {
            solver: 'barnesHut',
            barnesHut: {
                gravitationalConstant: -3000,
                centralGravity: 0.3,
                springLength: 130,
                springConstant: 0.04,
                damping: 0.09
            },
            stabilization: { iterations: 150 }
        },
        interaction: { hover: true, tooltipDelay: 200 }
    };

    networkInstance = new vis.Network(container, data, options);
}

function updateRelationshipsGraph(services, relationships) {
    if (!networkInstance) initRelationshipsGraph();

    const nodeArray = [];
    const edgeArray = [];

    // 1. Build Nodes from Services
    services.forEach(s => {
        const isSensor = (s.category === 'Sensor');
        nodeArray.push({
            id: s.name,
            label: `${s.name}\n[${s.entity || s.thing_id}]`,
            title: `Thing: ${s.thing_id} | Type: ${s.type} | Inputs: ${s.num_inputs}`,
            color: {
                background: isSensor ? '#0288d1' : '#2e7d32',
                border: isSensor ? '#01579b' : '#1b5e20',
                highlight: { background: isSensor ? '#03a9f4' : '#4caf50' }
            },
            font: { color: '#ffffff' }
        });
    });

    // 2. Build Edges from Relationships (Order-based and Condition-based)
    relationships.forEach((r, idx) => {
        const isCondition = (r.type === 'Condition-based');
        edgeArray.push({
            id: r.id || `edge_${idx}`,
            from: r.source_service,
            to: r.target_service,
            label: isCondition ? `IF ${r.condition}` : 'THEN',
            arrows: 'to',
            color: {
                color: isCondition ? '#e65100' : '#455a64',
                highlight: isCondition ? '#ff9800' : '#78909c'
            },
            dashes: !isCondition, // Dashed line for Order-based, Solid for Condition-based
            font: {
                align: 'top',
                size: 11,
                color: isCondition ? '#d84315' : '#37474f',
                strokeWidth: 2,
                strokeColor: '#ffffff'
            }
        });
    });

    graphNodes.clear();
    graphEdges.clear();
    graphNodes.add(nodeArray);
    graphEdges.add(edgeArray);
    networkInstance.fit();
}
