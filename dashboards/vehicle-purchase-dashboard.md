# Dashboard: Detran Vehicle Purchase

## Onde criar

`Self-Service > Dashboards > New`

## Nome

`Detran Vehicle Purchase Dashboard`

## Indicadores

Crie relatorios em **Reports > Create New**:

1. `Vehicle Purchases by Status`
   - Table: `u_vehicle_purchase`
   - Type: Pie
   - Group by: `u_status`

2. `Vehicle Purchases by UF`
   - Type: Bar
   - Group by: `u_uf`

3. `Total Purchase Offer by Month`
   - Type: Time Series
   - Aggregation: Sum `u_purchase_offer`
   - Trend by: `sys_created_on`

4. `Average Approval Time`
   - Fonte recomendada: SLA ou metric definition

5. `Incomplete by Approval Step`
   - Agrupar por `u_owner_approval` e `u_manager_approval`

## Publico

Compartilhe com:

- `x_snc_detran_vehicle.manager`
- `x_snc_detran_vehicle.admin`
