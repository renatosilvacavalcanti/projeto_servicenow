var VehiclePurchaseAjax = Class.create();
VehiclePurchaseAjax.prototype = Object.extendsObject(AbstractAjaxProcessor, {
    /**
     * Client-callable method used by the Record Producer Catalog Client Script.
     */
    getVehicleByNameAndChassi: function() {
        var name = this.getParameter('sysparm_car_name');
        var chassi = this.getParameter('sysparm_chassi');

        var utils = new VehicleIntegrationUtils();
        var result = utils.getVehicleByNameAndChassi(name, chassi);

        return JSON.stringify(result);
    },

    /**
     * Backward-compatible method.
     */
    getVehicleByChassi: function() {
        return this.getVehicleByNameAndChassi();
    },

    type: 'VehiclePurchaseAjax'
});
