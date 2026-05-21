# UI Policy: DVP - Show Bank Data On Owner Approval

## Onde criar

`System UI > UI Policies > New`

## Configuracao

- Table: `u_vehicle_purchase`
- Short description: `DVP - Show Bank Data On Owner Approval`
- Active: `true`
- On load: `true`
- Reverse if false: `true`

## Condicao

```text
Owner Approval is Approved
```

## Campos mostrados

Crie UI Policy Actions com `Visible = true` para:

- `u_bank`
- `u_bank_agency`
- `u_bank_account`
- `u_pix`

Opcionalmente marque `Mandatory = true` se o processo exigir dados bancarios antes da aprovacao gerencial.
