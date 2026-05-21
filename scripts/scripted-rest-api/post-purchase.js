(function process(request, response) {
    var body = request.body && request.body.data ? request.body.data : {};
    var requiredFields = ['car_name', 'chassi', 'purchase_offer'];
    var missing = [];

    for (var i = 0; i < requiredFields.length; i++) {
        if (gs.nil(body[requiredFields[i]])) {
            missing.push(requiredFields[i]);
        }
    }

    if (missing.length) {
        response.setStatus(400);
        response.setBody({
            error: 'Missing required fields.',
            fields: missing
        });
        return;
    }

    var purchase = new GlideRecord('u_vehicle_purchase');
    purchase.initialize();
    purchase.u_car_name = body.car_name;
    purchase.u_chassi = body.chassi;
    purchase.u_purchase_offer = body.purchase_offer;
    purchase.u_car_info = body.car_info || '';
    purchase.u_owner = body.owner || '';
    purchase.u_uf = body.uf || '';
    purchase.u_brand = body.brand || '';
    purchase.u_model = body.model || '';
    purchase.u_year = body.year || '';
    purchase.u_fipe_value = body.fipe_value || '';
    purchase.u_status = 'Pending Owner';
    purchase.u_owner_approval = 'Pending';
    purchase.u_manager_approval = 'Pending';

    if (purchase.isValidField('u_buyer')) {
        purchase.u_buyer = gs.getUserID();
    }

    var sysId = purchase.insert();
    if (!sysId) {
        response.setStatus(500);
        response.setBody({
            error: 'Could not create vehicle purchase.'
        });
        return;
    }

    response.setStatus(201);
    response.setBody({
        sys_id: String(sysId),
        number: purchase.isValidField('number') ? String(purchase.getDisplayValue('number')) : '',
        status: String(purchase.u_status)
    });
})(request, response);
