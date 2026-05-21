/**
 * Business Rule: DVP - Update Purchase Status
 *
 * Table: u_vehicle_purchase
 * When: before insert/update
 *
 * Mantem status coerente mesmo quando alteracoes forem feitas fora do Flow.
 */
(function executeRule(current, previous) {
    if (current.u_owner_approval == 'Rejected' || current.u_manager_approval == 'Rejected') {
        current.u_status = 'Incomplete';
        return;
    }

    if (current.u_owner_approval == 'Approved' && current.u_manager_approval == 'Approved') {
        current.u_status = 'Approved';
        return;
    }

    if (current.u_owner_approval == 'Approved' && current.u_manager_approval == 'Pending') {
        current.u_status = 'Pending Manager';
        return;
    }

    if (current.u_owner_approval == 'Pending') {
        current.u_status = 'Pending Owner';
        return;
    }

    if (gs.nil(current.u_status)) {
        current.u_status = 'Draft';
    }
})(current, previous);
