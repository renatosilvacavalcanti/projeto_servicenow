# SLA: Vehicle Purchase Approval

## Onde criar

`Service Level Management > SLA Definitions > New`

## SLA Proprietario

- Name: `DVP - Owner Approval SLA`
- Table: `u_vehicle_purchase`
- Start condition: `u_status is Pending Owner`
- Stop condition: `u_owner_approval is Approved OR u_owner_approval is Rejected`
- Duration: `2 business days`
- Retroactive start: `sys_created_on`

## SLA Gerente

- Name: `DVP - Manager Approval SLA`
- Table: `u_vehicle_purchase`
- Start condition: `u_status is Pending Manager`
- Stop condition: `u_manager_approval is Approved OR u_manager_approval is Rejected`
- Duration: `3 business days`

## Pause/Cancel

Cancel condition:

- `u_status is Approved`
- `u_status is Incomplete`
- `u_status is Rejected`

## Notificacoes

Sugestao:

- 50% do SLA: aviso ao aprovador.
- 80% do SLA: aviso ao aprovador e gerente.
- Breach: aviso ao admin do processo.
