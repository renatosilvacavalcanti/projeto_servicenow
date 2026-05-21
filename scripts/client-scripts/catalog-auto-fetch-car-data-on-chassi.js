function onChange(control, oldValue, newValue, isLoading) {
    if (isLoading) {
        return;
    }

    fetchVehicleData();
}

function fetchVehicleData() {
    var carName = g_form.getValue('car_name');
    var chassi = g_form.getValue('car_chassi');

    if (!carName || !chassi) {
        return;
    }

    g_form.hideFieldMsg('car_chassi', true);
    g_form.showFieldMsg('car_chassi', 'Searching vehicle data...', 'info');

    var ga = new GlideAjax('VehiclePurchaseAjax');
    ga.addParam('sysparm_name', 'getVehicleByNameAndChassi');
    ga.addParam('sysparm_car_name', carName);
    ga.addParam('sysparm_chassi', chassi);
    ga.getXMLAnswer(function(answer) {
        g_form.hideFieldMsg('car_chassi', true);

        var result;
        try {
            result = JSON.parse(answer || '{}');
        } catch (ex) {
            g_form.showFieldMsg('car_chassi', 'Invalid integration response.', 'error');
            return;
        }

        if (!result.success) {
            g_form.showFieldMsg('car_chassi', result.message || 'Vehicle lookup failed.', 'error');
            return;
        }

        if (!result.found) {
            g_form.showFieldMsg('car_chassi', 'Vehicle not found for the informed name and chassi.', 'warning');
            return;
        }

        g_form.setValue('owner', result.owner || '');
        g_form.setValue('uf', result.uf || '');
        g_form.setValue('brand', result.brand || '');
        g_form.setValue('model', result.model || '');
        g_form.setValue('year', result.year || '');
        g_form.setValue('fipe_value', result.fipe_value || '');
        g_form.setValue('car_info', result.description || result.car_info || '');
    });
}
