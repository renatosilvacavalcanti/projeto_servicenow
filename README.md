# Detran Vehicle Purchase

Projeto enterprise ServiceNow baseado no desafio Chain Academy para compra ficticia de veiculos.

## Arquitetura

- Scoped Application: `x_snc_detran_vehicle`
- Service Portal
- Record Producer
- Catalog Client Script
- GlideAjax
- Script Include
- `RESTMessageV2`
- Flow Designer
- Decision Table
- Aprovacao/Reprovacao
- Business Rules
- UI Policies
- ACLs
- Scripted REST API
- Update Set
- Dashboard, relatorios, SLA, comentarios e anexos

## Tabela Principal

Tabela: `u_vehicle_purchase`

| Campo | Tipo |
|---|---|
| `u_car_name` | String |
| `u_chassi` | String |
| `u_purchase_offer` | Currency |
| `u_car_info` | HTML |
| `u_owner` | Reference `sys_user` |
| `u_uf` | String |
| `u_brand` | String |
| `u_model` | String |
| `u_year` | Integer |
| `u_fipe_value` | Decimal |
| `u_status` | Choice: Draft, Pending Owner, Pending Manager, Approved, Rejected, Incomplete |
| `u_owner_approval` | Choice: Approved, Rejected, Pending |
| `u_manager_approval` | Choice: Approved, Rejected, Pending |

Campos adicionais recomendados para UI Policy e controle enterprise:

| Campo | Tipo |
|---|---|
| `u_bank` | String |
| `u_bank_agency` | String |
| `u_bank_account` | String |
| `u_pix` | String |
| `u_buyer` | Reference `sys_user` |
| `u_regional_manager` | Reference `sys_user` |

## Estrutura

```text
.
|-- README.md
|-- catalog/
|   |-- car-purchase-offer-record-producer.md
|   `-- record-producer-script.js
|-- decision-table/
|   `-- uf-manager-routing.md
|-- docs/
|   |-- 01-application-and-table.md
|   |-- 02-service-portal-record-producer.md
|   |-- 03-integration-glideajax-restmessage.md
|   |-- 04-flow-designer-decision-table.md
|   |-- 05-business-rules-ui-policies.md
|   |-- 06-security-acls.md
|   |-- 07-api-dashboard-sla.md
|   `-- 08-test-and-publish.md
|-- flow/
|   `-- vehicle-purchase-approval-flow.md
|-- scripts/
|   |-- acl/
|   |-- business-rules/
|   |-- client-scripts/
|   |-- script-includes/
|   |-- scripted-rest-api/
|   `-- ui-policies/
|-- sla/
|   `-- vehicle-purchase-sla.md
|-- dashboards/
|   `-- vehicle-purchase-dashboard.md
`-- update-set-blueprint/
    `-- implementation-checklist.md
```

## Fluxo Funcional

1. Comprador acessa o Service Portal.
2. Comprador abre o Record Producer `Car Purchase Offer`.
3. Ao preencher `Car Name` e `Car Chassi`, o Catalog Client Script chama GlideAjax.
4. GlideAjax chama `VehicleIntegrationUtils`.
5. `VehicleIntegrationUtils` consulta a API externa com `RESTMessageV2` e Basic Auth.
6. O formulario e preenchido automaticamente com proprietario, UF, marca, modelo, ano, FIPE e descricao.
7. O Record Producer cria registro em `u_vehicle_purchase`.
8. Flow Designer pede aprovacao do proprietario.
9. Decision Table `UF Manager Routing` resolve o gerente regional.
10. Flow Designer pede aprovacao do gerente.
11. Compra termina como `Approved` ou `Incomplete`.

## Credenciais da Integracao

Para o desafio:

- Usuario: `detran.integration`
- Senha: `Desafio@2024`

Em ambiente real, armazene em propriedades criptografadas ou Credential Alias.

## Como Comecar

Siga a documentacao em `docs/` na ordem numerica. O checklist final esta em:

`update-set-blueprint/implementation-checklist.md`
