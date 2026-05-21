/**
 * Business Rule: DVP - Validate Vehicle Purchase
 *
 * Table: u_vehicle_purchase
 * When: before insert/update
 *
 * Impede criacao/aprovacao sem dados obrigatorios.
 */
(function executeRule(current, previous) {
    var basicRequiredFields = {
        u_car_name: 'Car Name is required.',
        u_chassi: 'Chassi is required.',
        u_purchase_offer: 'Purchase Offer is required.'
    };

    for (var fieldName in basicRequiredFields) {
        if (gs.nil(current.getValue(fieldName))) {
            gs.addErrorMessage(basicRequiredFields[fieldName]);
            current.setAbortAction(true);
            return;
        }
    }

    if (parseFloat(current.getValue('u_purchase_offer')) <= 0) {
        gs.addErrorMessage('Purchase Offer must be greater than zero.');
        current.setAbortAction(true);
        return;
    }

    var approvingOwner = current.u_owner_approval.changesTo('Approved');
    var approvingManager = current.u_manager_approval.changesTo('Approved');

    if (!approvingOwner && !approvingManager) {
        return;
    }

    var utils = new VehicleIntegrationUtils();
    var missing = utils.validateMandatoryPurchaseData(current);

    if (missing.length) {
        gs.addErrorMessage('Cannot approve purchase. Missing mandatory vehicle data: ' + missing.join(', '));
        current.setAbortAction(true);
    }
})(current, previous);
