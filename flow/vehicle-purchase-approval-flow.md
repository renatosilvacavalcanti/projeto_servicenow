# Flow: Vehicle Purchase Approval Flow

## Onde criar

`Process Automation > Flow Designer > New > Flow`

## Configuracao

- Name: `Vehicle Purchase Approval Flow`
- Application: `Detran Vehicle Purchase`
- Run as: `System User`
- Trigger: record created on `u_vehicle_purchase`

## Sequencia

```text
Record created
  -> Validate mandatory data
  -> Update status Pending Owner
  -> Ask For Approval: Owner
      -> Rejected: Incomplete
      -> Approved: Pending Manager
  -> Make a decision: UF Manager Routing
  -> Ask For Approval: Regional Manager
      -> Rejected: Incomplete
      -> Approved: Approved
```

## Aprovacao do proprietario

Action: `Ask For Approval`

- Record: Trigger record
- Approver: `u_owner`
- Approval field: `u_owner_approval`

Resultado:

- Approved:
  - `u_owner_approval = Approved`
  - `u_status = Pending Manager`
- Rejected:
  - `u_owner_approval = Rejected`
  - `u_status = Incomplete`

## Decision Table

Action: `Make a decision`

- Decision: `UF Manager Routing`
- Input: `u_uf`
- Output: `Regional Manager`

## Aprovacao do gerente

Action: `Ask For Approval`

- Approver: `Regional Manager` retornado pela Decision Table
- Approval field: `u_manager_approval`

Resultado:

- Approved:
  - `u_manager_approval = Approved`
  - `u_status = Approved`
- Rejected:
  - `u_manager_approval = Rejected`
  - `u_status = Incomplete`
