# Etapa 11 - Segurança e ACLs

## Roles

Crie em **User Administration > Roles**:

- `x_snc_detran_vehicle.buyer`
- `x_snc_detran_vehicle.owner`
- `x_snc_detran_vehicle.manager`
- `x_snc_detran_vehicle.admin`

## Regras de acesso

### Comprador

Comprador ve somente registros criados por ele.

Script ACL:

`scripts/acl/read-buyer-only.js`

### Proprietario

Proprietario ve somente registros onde `u_owner` e ele.

Script ACL:

`scripts/acl/read-owner-only.js`

### Gerente

Gerente ve registros de sua regiao.

Script ACL:

`scripts/acl/read-manager-region.js`

## Onde criar

`System Security > Access Control (ACL) > New`

Crie ACLs para:

- Table: `u_vehicle_purchase`
- Operation: `read`
- Operation: `write`
- Operation: `create`
- Operation: `delete`

Recomendacao:

- `delete`: apenas admin.
- `create`: comprador e admin.
- `write`: comprador enquanto Draft/Pending Owner, proprietario em aprovacao, gerente em aprovacao, admin sempre.

## Observacao importante

UI Policy nao substitui ACL. UI Policy melhora a tela; ACL protege dado no servidor.
