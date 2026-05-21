answer = false;

if (gs.hasRole('x_snc_detran_vehicle.admin')) {
    answer = true;
} else if (current.isValidField('u_buyer') && current.u_buyer == gs.getUserID()) {
    answer = true;
}
