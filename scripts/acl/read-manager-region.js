answer = false;

if (gs.hasRole('x_snc_detran_vehicle.admin')) {
    answer = true;
} else if (current.isValidField('u_regional_manager') && current.u_regional_manager == gs.getUserID()) {
    answer = true;
} else {
    var utils = new VehicleIntegrationUtils();
    var managerSysId = utils.getRegionalManagerSysId(current.u_uf);
    answer = managerSysId == gs.getUserID();
}
