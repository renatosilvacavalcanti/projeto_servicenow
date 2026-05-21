# Etapas 10 e 12 - Diferenciais, Dashboard, SLA e API

## Dashboard

Blueprint:

`dashboards/vehicle-purchase-dashboard.md`

Relatorios sugeridos:

- Compras por status.
- Compras por UF.
- Valor ofertado total por mes.
- Tempo medio ate aprovacao.
- Reprovacoes por etapa.

## SLA

Blueprint:

`sla/vehicle-purchase-sla.md`

Sugestoes:

- SLA aprovacao proprietario: 2 dias uteis.
- SLA aprovacao gerente: 3 dias uteis.
- Pausar quando status for `Incomplete`, `Approved` ou `Rejected`.

## Activity Stream

Ative na tabela:

- Audit
- Activity formatter
- Comments
- Work notes

## Historico de aprovacao

Use:

- `sysapproval_approver`
- Flow executions
- Activity Stream

## Upload de anexos

Na tabela `u_vehicle_purchase`, habilite attachments.

Sugestoes de anexos:

- Documento do veiculo.
- Foto do veiculo.
- Comprovante da oferta.

## Scripted REST API

Crie em:

`System Web Services > Scripted REST APIs`

- Name: `Detran Purchase API`
- API ID: `detran`

Resources:

- `GET /purchase`
- `POST /purchase`

URL real em scoped app:

```text
GET /api/x_snc_detran_vehicle/detran/purchase
POST /api/x_snc_detran_vehicle/detran/purchase
```

Alias solicitado no desafio:

```text
GET /api/detran/purchase
POST /api/detran/purchase
```

Scripts:

- `scripts/scripted-rest-api/get-purchases.js`
- `scripts/scripted-rest-api/post-purchase.js`
