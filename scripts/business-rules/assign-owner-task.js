/**
 * Business Rule: DVP - Assign Owner On Create
 *
 * Table: u_vehicle_purchase
 * When: before insert
 *
 * Responsabilidade:
 * - Define comprador.
 * - Garante aprovacao inicial pendente.
 * - Resolve gerente regional com base na UF, quando o campo existir.
 */
(function executeRule(current, previous) {
    if (gs.nil(current.u_buyer)) {
        current.u_buyer = gs.getUserID();
    }

    if (gs.nil(current.u_status)) {
        current.u_status = 'Pending Owner';
    }

    if (gs.nil(current.u_owner_approval)) {
        current.u_owner_approval = 'Pending';
    }

    if (gs.nil(current.u_manager_approval)) {
        current.u_manager_approval = 'Pending';
    }

    if (!gs.nil(current.u_uf) && current.isValidField('u_regional_manager')) {
        var utils = new VehicleIntegrationUtils();
        var managerSysId = utils.getRegionalManagerSysId(current.u_uf);

        if (managerSysId) {
            current.u_regional_manager = managerSysId;
        }
    }
})(current, previous);
