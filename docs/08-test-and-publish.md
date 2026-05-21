# Etapa 14 - Testes, Validacao, Impersonate e Publicacao

## Como testar o Record Producer

1. Acesse o Service Portal.
2. Abra `Car Purchase Offer`.
3. Preencha `Car Name`.
4. Preencha `Car Chassi`.
5. Confirme preenchimento automatico de:
   - Owner
   - UF
   - Brand
   - Model
   - Year
   - FIPE Value
   - Car Info
6. Informe `Purchase Offer`.
7. Envie o formulario.

## Como testar a integracao REST

1. Abra `VehicleIntegrationUtils`.
2. Use **Scripts - Background** em ambiente de desenvolvimento:

```javascript
var result = new VehicleIntegrationUtils().getVehicleByNameAndChassi('Civic', 'CHASSI123');
gs.info(JSON.stringify(result));
```

3. Valide HTTP status, logs e JSON retornado.

## Como testar aprovacao com impersonate

1. Crie uma compra.
2. Impersonate o usuario em `u_owner`.
3. Aprove ou rejeite.
4. Se aprovado, impersonate o gerente regional retornado pela Decision Table.
5. Aprove ou rejeite.
6. Confirme status final:
   - `Approved`
   - `Incomplete`

## Como validar ACLs

Teste com quatro perfis:

- comprador
- proprietario
- gerente regional
- admin

Confirme:

- comprador ve somente seus registros.
- proprietario ve registros atribuidos a ele.
- gerente ve registros de sua regiao.
- admin ve todos.

## Como publicar no portal

1. Garanta que o Record Producer esta ativo.
2. Relacione a categoria ao portal.
3. Abra `/sp` ou `/detran`.
4. Pesquise `Car Purchase Offer`.
5. Teste em desktop e mobile.

## Como validar Update Set

1. Abra o Update Set.
2. Clique em **Preview**.
3. Corrija conflitos.
4. Execute testes.
5. Clique em **Commit** somente apos validacao.
