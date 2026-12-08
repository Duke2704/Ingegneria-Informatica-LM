/**
 * Relationships Viewer
 * Requirement 2: Clean visual presentation of all Order-based and Condition-based relationships
 */

function updateRelationshipsView(services, relationships) {
    const container = document.getElementById('relationships-container');
    if (!container) return;

    if (!relationships || relationships.length === 0) {
        container.innerHTML = '<div class="text-muted p-4 text-center">No service relationships discovered yet. Listening to Atlas tweets...</div>';
        return;
    }

    container.innerHTML = `
        <div class="row g-3">
            ${relationships.map((r, idx) => {
                const isCondition = (r.type === 'Condition-based');
                return `
                    <div class="col-md-6 col-lg-4">
                        <div class="card h-100 border-0 shadow-sm relationship-card ${isCondition ? 'border-start-condition' : 'border-start-order'}">
                            <div class="card-body">
                                <div class="d-flex justify-content-between align-items-center mb-2">
                                    <span class="badge ${isCondition ? 'bg-warning text-dark' : 'bg-secondary'}">
                                        ${r.type}
                                    </span>
                                    <small class="text-muted">#${idx + 1}</small>
                                </div>
                                <div class="flow-preview my-3 p-2 bg-light rounded text-center">
                                    <span class="badge bg-primary px-2 py-1">${r.source_service}</span>
                                    <div class="my-1">
                                        <span class="small fw-bold text-danger">
                                            ${isCondition ? `⬇ IF (${r.condition}) ⬇` : '⬇ THEN (on completion) ⬇'}
                                        </span>
                                    </div>
                                    <span class="badge bg-success px-2 py-1">${r.target_service}</span>
                                </div>
                                <p class="card-text small text-muted mb-0">
                                    ${r.description || 'Service dependency announced in Smart Space'}
                                </p>
                            </div>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}
