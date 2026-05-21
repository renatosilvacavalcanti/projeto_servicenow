# Etapas 8 e 9 - Business Rules e UI Policies

## Business Rules

Crie em **System Definition > Business Rules**.

### 1. Atribuir automaticamente para proprietario

- Name: `DVP - Assign Owner On Create`
- Table: `u_vehicle_purchase`
- When: `before`
- Insert: `true`
- Script: `scripts/business-rules/assign-owner-task.js`

Responsabilidade:

- Define comprador.
- Define status inicial.
- Resolve gerente regional quando possivel.

### 2. Se rejeitado, status Incomplete

### 3. Se aprovado, status Approved

Ambas ficam no script:

`scripts/business-rules/update-purchase-status.js`

- Name: `DVP - Update Purchase Status`
- Table: `u_vehicle_purchase`
- When: `before`
- Insert/update: `true`

### 4. Impedir aprovacao sem dados obrigatorios

Script:

`scripts/business-rules/validate-vehicle-purchase.js`

Valida:

- nome
- chassi
- oferta
- proprietario
- UF
- marca
- modelo
- ano
- FIPE

## UI Policies

Crie em **System UI > UI Policies**.

### Mostrar dados bancarios

Arquivo:

`scripts/ui-policies/show-bank-data-on-approval.md`

Condicao:

```text
Owner Approval is Approved
```

Mostrar:

- `u_bank`
- `u_bank_agency`
- `u_bank_account`
- `u_pix`

### Bloquear aprovado

Arquivo:

`scripts/ui-policies/lock-approved-record.md`

Condicao:

```text
Status is Approved
```

Acao:

- todos os campos principais ficam read only.
