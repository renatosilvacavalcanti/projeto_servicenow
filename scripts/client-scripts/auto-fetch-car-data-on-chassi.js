function onChange(control, oldValue, newValue, isLoading, isTemplate) {
    if (isLoading || isTemplate) {
        return;
    }

    var carName = g_form.getValue('u_car_name');
    var chassi = g_form.getValue('u_chassi');

    if (!carName || !chassi) {
        return;
    }

    g_form.hideFieldMsg('u_chassi', true);
    g_form.showFieldMsg('u_chassi', 'Searching vehicle data...', 'info');

    var ga = new GlideAjax('VehiclePurchaseAjax');
    ga.addParam('sysparm_name', 'getVehicleByNameAndChassi');
    ga.addParam('sysparm_car_name', carName);
    ga.addParam('sysparm_chassi', chassi);
    ga.getXMLAnswer(function(answer) {
        g_form.hideFieldMsg('u_chassi', true);

        var result;
        try {
            result = JSON.parse(answer || '{}');
        } catch (ex) {
            g_form.showFieldMsg('u_chassi', 'Invalid integration response.', 'error');
            return;
        }

        if (!result.success || !result.found) {
            g_form.showFieldMsg('u_chassi', result.message || 'Vehicle not found.', 'warning');
            return;
        }

        g_form.setValue('u_owner', result.owner || '');
        g_form.setValue('u_uf', result.uf || '');
        g_form.setValue('u_brand', result.brand || '');
        g_form.setValue('u_model', result.model || '');
        g_form.setValue('u_year', result.year || '');
        g_form.setValue('u_fipe_value', result.fipe_value || '');
        g_form.setValue('u_car_info', result.description || result.car_info || '');
    });
}
