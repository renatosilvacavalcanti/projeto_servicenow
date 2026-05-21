# Etapas 1 e 2 - Application e Tabela Principal

## Scoped Application

Crie em **System Applications > Studio > Create Application**.

- Name: `Detran Vehicle Purchase`
- Scope: `x_snc_detran_vehicle`
- Menu: `Detran Vehicle Purchase`
- Update Set: `Detran Vehicle Purchase - Initial Enterprise Build`

## Tabela

Crie em **Studio > Create Application File > Data Model > Table**.

- Label: `Vehicle Purchase`
- Name: `u_vehicle_purchase`
- Create module: `true`
- Auto-number: recomendado
- Activity stream: recomendado para comentarios e historico
- Allow attachments: recomendado para upload de documentos

## Campos obrigatorios

| Label | Name | Type |
|---|---|---|
| Car Name | `u_car_name` | String |
| Chassi | `u_chassi` | String |
| Purchase Offer | `u_purchase_offer` | Currency |
| Car Info | `u_car_info` | HTML |
| Owner | `u_owner` | Reference `sys_user` |
| UF | `u_uf` | String |
| Brand | `u_brand` | String |
| Model | `u_model` | String |
| Year | `u_year` | Integer |
| FIPE Value | `u_fipe_value` | Decimal |
| Status | `u_status` | Choice |
| Owner Approval | `u_owner_approval` | Choice |
| Manager Approval | `u_manager_approval` | Choice |

## Choices

### `u_status`

- `Draft`
- `Pending Owner`
- `Pending Manager`
- `Approved`
- `Rejected`
- `Incomplete`

### `u_owner_approval`

- `Approved`
- `Rejected`
- `Pending`

### `u_manager_approval`

- `Approved`
- `Rejected`
- `Pending`

## Campos enterprise recomendados

Crie tambem:

- `u_buyer`: Reference `sys_user`
- `u_regional_manager`: Reference `sys_user`
- `u_bank`: String
- `u_bank_agency`: String
- `u_bank_account`: String
- `u_pix`: String

Esses campos permitem ACLs por comprador, aprovacao regional e UI Policy de dados bancarios.
