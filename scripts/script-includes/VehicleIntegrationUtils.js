var VehicleIntegrationUtils = Class.create();
VehicleIntegrationUtils.prototype = {
    initialize: function() {
        this.endpoint = 'https://chaintechsales.service-now.com/api/now/table/u_car';
        this.username = gs.getProperty('x_snc_detran_vehicle.integration.username', 'detran.integration');
        this.password = gs.getProperty('x_snc_detran_vehicle.integration.password', 'Desafio@2024');
        this.timeoutMs = parseInt(gs.getProperty('x_snc_detran_vehicle.integration.timeout_ms', '30000'), 10);
    },

    /**
     * Consulta a API externa do desafio Chain Academy por nome do carro e chassi.
     *
     * Query obrigatoria:
     * u_car_name=${name}^u_chassi=${chassi}
     */
    getVehicleByNameAndChassi: function(name, chassi) {
        if (gs.nil(name) || gs.nil(chassi)) {
            return this._error('Car Name and Chassi are required.', 400);
        }

        try {
            var request = new sn_ws.RESTMessageV2();
            request.setHttpMethod('GET');
            request.setEndpoint(this.endpoint);
            request.setBasicAuth(this.username, this.password);
            request.setHttpTimeout(this.timeoutMs);
            request.setRequestHeader('Accept', 'application/json');
            request.setQueryParameter('sysparm_query', 'u_car_name=' + name + '^u_chassi=' + chassi);
            request.setQueryParameter('sysparm_limit', '1');

            gs.info('[VehicleIntegrationUtils] Searching vehicle. name={0}, chassi={1}', name, chassi);

            var response = request.execute();
            var statusCode = response.getStatusCode();
            var body = response.getBody();

            if (statusCode < 200 || statusCode >= 300) {
                gs.error('[VehicleIntegrationUtils] REST lookup failed. HTTP {0}. Body: {1}', statusCode, body);
                return this._error('External vehicle lookup failed.', statusCode);
            }

            return this._parseVehicleResponse(body);
        } catch (ex) {
            gs.error('[VehicleIntegrationUtils] Unexpected integration error: {0}', ex.message || ex);
            return this._error('Unexpected integration error.', 500);
        }
    },

    /**
     * Metodo auxiliar legado, mantido para chamadas internas que tenham apenas chassi.
     */
    getCarByChassi: function(chassi) {
        return this.getVehicleByNameAndChassi('*', chassi);
    },

    /**
     * Retorna a regiao a partir da UF ou da propria regiao.
     */
    getRegionFromUF: function(ufOrRegion) {
        var value = String(ufOrRegion || '').toLowerCase().replace('-', '_');

        var regionByUF = {
            ac: 'norte',
            ap: 'norte',
            am: 'norte',
            pa: 'norte',
            ro: 'norte',
            rr: 'norte',
            to: 'norte',
            al: 'nordeste',
            ba: 'nordeste',
            ce: 'nordeste',
            ma: 'nordeste',
            pb: 'nordeste',
            pe: 'nordeste',
            pi: 'nordeste',
            rn: 'nordeste',
            se: 'nordeste',
            df: 'centro_oeste',
            go: 'centro_oeste',
            mt: 'centro_oeste',
            ms: 'centro_oeste',
            es: 'sudeste',
            mg: 'sudeste',
            rj: 'sudeste',
            sp: 'sudeste',
            pr: 'sul',
            rs: 'sul',
            sc: 'sul'
        };

        var validRegion = {
            norte: true,
            nordeste: true,
            centro_oeste: true,
            sudeste: true,
            sul: true
        };

        if (validRegion[value]) {
            return value;
        }

        return regionByUF[value] || '';
    },

    /**
     * Mantido como alias para compatibilidade com documentacao anterior.
     */
    getRegionFromState: function(stateOrRegion) {
        return this.getRegionFromUF(stateOrRegion);
    },

    getRegionalManagerName: function(ufOrRegion) {
        var region = this.getRegionFromUF(ufOrRegion);
        var managerByRegion = {
            norte: 'Abraham Lincoln',
            nordeste: 'Charles Beckley',
            centro_oeste: 'George Washington',
            sudeste: 'Taylor Vreeland',
            sul: 'Megan Burke'
        };

        return managerByRegion[region] || '';
    },

    getRegionalManagerSysId: function(ufOrRegion) {
        var managerName = this.getRegionalManagerName(ufOrRegion);
        if (!managerName) {
            gs.warn('[VehicleIntegrationUtils] No regional manager found for UF/region: {0}', ufOrRegion);
            return '';
        }

        var user = new GlideRecord('sys_user');
        user.addQuery('name', managerName);
        user.addActiveQuery();
        user.setLimit(1);
        user.query();

        if (user.next()) {
            return String(user.getUniqueValue());
        }

        gs.warn('[VehicleIntegrationUtils] Regional manager user not found: {0}', managerName);
        return '';
    },

    validateMandatoryPurchaseData: function(record) {
        var missing = [];
        var requiredFields = [
            'u_car_name',
            'u_chassi',
            'u_purchase_offer',
            'u_owner',
            'u_uf',
            'u_brand',
            'u_model',
            'u_year',
            'u_fipe_value'
        ];

        for (var i = 0; i < requiredFields.length; i++) {
            if (gs.nil(record.getValue(requiredFields[i]))) {
                missing.push(requiredFields[i]);
            }
        }

        return missing;
    },

    _parseVehicleResponse: function(body) {
        var payload = JSON.parse(body || '{}');
        var result = payload.result || [];

        if (!result.length) {
            gs.info('[VehicleIntegrationUtils] Vehicle not found in external API.');
            return {
                success: true,
                found: false,
                message: 'Vehicle not found.'
            };
        }

        var car = result[0];
        var vehicle = {
            success: true,
            found: true,
            owner: this._getValue(car.u_owner),
            uf: this._getValue(car.u_uf || car.u_state),
            model: this._getValue(car.u_model || car.u_modelo),
            brand: this._getValue(car.u_brand || car.u_marca),
            year: this._getValue(car.u_year || car.u_ano),
            fipe_value: this._getValue(car.u_fipe_value || car.u_valor_fipe),
            description: this._getValue(car.u_description || car.u_descricao || car.u_car_info),
            car_info: JSON.stringify(car)
        };

        gs.info('[VehicleIntegrationUtils] Vehicle found. owner={0}, uf={1}, brand={2}, model={3}', vehicle.owner, vehicle.uf, vehicle.brand, vehicle.model);
        return vehicle;
    },

    _getValue: function(value) {
        if (value && typeof value === 'object' && value.value) {
            return String(value.value);
        }

        if (value && typeof value === 'object' && value.display_value) {
            return String(value.display_value);
        }

        return String(value || '');
    },

    _error: function(message, statusCode) {
        return {
            success: false,
            found: false,
            status_code: statusCode || 500,
            message: message
        };
    },

    type: 'VehicleIntegrationUtils'
};
