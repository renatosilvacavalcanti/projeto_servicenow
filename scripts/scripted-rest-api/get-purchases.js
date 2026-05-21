(function process(request, response) {
    var query = request.queryParams || {};
    var limit = parseInt((query.limit && query.limit[0]) || '50', 10);

    if (isNaN(limit) || limit <= 0 || limit > 100) {
        limit = 50;
    }

    var purchase = new GlideRecord('u_vehicle_purchase');

    if (query.status && query.status[0]) {
        purchase.addQuery('u_status', query.status[0]);
    }

    if (query.chassi && query.chassi[0]) {
        purchase.addQuery('u_chassi', query.chassi[0]);
    }

    if (query.uf && query.uf[0]) {
        purchase.addQuery('u_uf', query.uf[0]);
    }

    purchase.orderByDesc('sys_created_on');
    purchase.setLimit(limit);
    purchase.query();

    var result = [];
    while (purchase.next()) {
        result.push({
            sys_id: String(purchase.getUniqueValue()),
            number: purchase.isValidField('number') ? String(purchase.getDisplayValue('number')) : '',
            car_name: String(purchase.u_car_name || ''),
            chassi: String(purchase.u_chassi || ''),
            purchase_offer: String(purchase.u_purchase_offer || ''),
            owner: String(purchase.getDisplayValue('u_owner') || ''),
            uf: String(purchase.u_uf || ''),
            brand: String(purchase.u_brand || ''),
            model: String(purchase.u_model || ''),
            year: String(purchase.u_year || ''),
            fipe_value: String(purchase.u_fipe_value || ''),
            status: String(purchase.u_status || ''),
            owner_approval: String(purchase.u_owner_approval || ''),
            manager_approval: String(purchase.u_manager_approval || ''),
            created_on: String(purchase.sys_created_on || '')
        });
    }

    response.setStatus(200);
    response.setBody({
        count: result.length,
        result: result
    });
})(request, response);
