# Etapas 6 e 7 - Flow Designer e Decision Table

## Flow Designer

Crie em:

`Process Automation > Flow Designer > New > Flow`

- Name: `Vehicle Purchase Approval Flow`
- Application: `Detran Vehicle Purchase`
- Run as: `System User`

## Trigger

- Table: `u_vehicle_purchase`
- Trigger: Record created
- Condition: `u_status` is `Pending Owner`

## Fluxo

```text
Comprador cria oferta
  -> Sistema atribui proprietario
  -> Ask for Approval: proprietario
      -> Rejected: u_status = Incomplete
      -> Approved: u_status = Pending Manager
  -> Decision Table: UF Manager Routing
  -> Ask for Approval: gerente regional
      -> Rejected: u_status = Incomplete
      -> Approved: u_status = Approved
```

## Etapa de proprietario

Action: **Ask For Approval**

- Record: Vehicle Purchase
- Approver: `u_owner`
- On approve:
  - `u_owner_approval = Approved`
  - `u_status = Pending Manager`
- On reject:
  - `u_owner_approval = Rejected`
  - `u_status = Incomplete`

## Decision Table

Crie:

`decision-table/uf-manager-routing.md`

- Name: `UF Manager Routing`
- Input: `UF`
- Output: `Regional Manager`

Mapeamento:

- Norte -> Abraham Lincoln
- Nordeste -> Charles Beckley
- Centro-Oeste -> George Washington
- Sudeste -> Taylor Vreeland
- Sul -> Megan Burke

## Etapa do gerente

Action: **Ask For Approval**

- Approver: saida da Decision Table
- On approve:
  - `u_manager_approval = Approved`
  - `u_status = Approved`
- On reject:
  - `u_manager_approval = Rejected`
  - `u_status = Incomplete`

## Historico de aprovacao

Use a tabela nativa `sysapproval_approver` e Activity Stream do registro para historico.
