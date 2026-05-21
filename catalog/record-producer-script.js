current.u_car_name = producer.car_name;
current.u_chassi = producer.car_chassi;
current.u_purchase_offer = producer.purchase_offer;
current.u_car_info = producer.car_info;
current.u_owner = producer.owner;
current.u_uf = producer.uf;
current.u_brand = producer.brand;
current.u_model = producer.model;
current.u_year = producer.year;
current.u_fipe_value = producer.fipe_value;
current.u_status = 'Pending Owner';
current.u_owner_approval = 'Pending';
current.u_manager_approval = 'Pending';

if (current.isValidField('u_buyer')) {
    current.u_buyer = gs.getUserID();
}
