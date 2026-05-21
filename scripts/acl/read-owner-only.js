answer = false;

if (gs.hasRole('x_snc_detran_vehicle.admin')) {
    answer = true;
} else if (!gs.nil(current.u_owner) && current.u_owner == gs.getUserID()) {
    answer = true;
}
