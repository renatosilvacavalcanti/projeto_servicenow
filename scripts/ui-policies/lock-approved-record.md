# UI Policy: DVP - Lock Approved Purchase

## Onde criar

`System UI > UI Policies > New`

## Configuracao

- Table: `u_vehicle_purchase`
- Short description: `DVP - Lock Approved Purchase`
- Active: `true`
- On load: `true`
- Reverse if false: `true`

## Condicao

```text
Status is Approved
```

## UI Policy Actions

Defina `Read only = true` para:

- `u_car_name`
- `u_chassi`
- `u_purchase_offer`
- `u_car_info`
- `u_owner`
- `u_uf`
- `u_brand`
- `u_model`
- `u_year`
- `u_fipe_value`
- `u_status`
- `u_owner_approval`
- `u_manager_approval`
- `u_bank`
- `u_bank_agency`
- `u_bank_account`
- `u_pix`

## Observacao

Essa politica melhora a experiencia no formulario. A protecao real deve ser reforcada com ACL e Business Rule.
