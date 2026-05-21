# Etapas 4 e 5 - Catalog Client Script, GlideAjax, Script Include e RESTMessageV2

## Fluxo Tecnico

```text
Catalog Client Script
  -> GlideAjax
  -> VehiclePurchaseAjax
  -> VehicleIntegrationUtils
  -> RESTMessageV2
  -> API externa u_car
  -> JSON
  -> Preenchimento automatico do formulario
```

## Catalog Client Script

Crie em:

`Service Catalog > Catalog Definitions > Catalog Client Scripts`

Crie dois scripts `onChange`, um para cada variavel:

- `car_name`
- `car_chassi`

Use o mesmo script:

`scripts/client-scripts/catalog-auto-fetch-car-data-on-chassi.js`

O script so chama a integracao quando nome e chassi estiverem preenchidos.

## Script Include Ajax

Crie em **System Definition > Script Includes**:

- Name: `VehiclePurchaseAjax`
- Client callable: `true`
- Script: `scripts/script-includes/VehiclePurchaseAjax.js`

## Script Include de Integracao

Crie em **System Definition > Script Includes**:

- Name: `VehicleIntegrationUtils`
- Client callable: `false`
- Script: `scripts/script-includes/VehicleIntegrationUtils.js`

## REST externo

Endpoint:

```text
https://chaintechsales.service-now.com/api/now/table/u_car
```

Metodo:

```text
GET
```

Basic Auth:

- Usuario: `detran.integration`
- Senha: `Desafio@2024`

Query:

```text
u_car_name=${name}^u_chassi=${chassi}
```

## Retorno esperado

O Script Include retorna:

- `owner`
- `uf`
- `model`
- `brand`
- `year`
- `fipe_value`
- `description`
- `car_info`

## Boas praticas incluidas

- `try/catch`
- `setHttpTimeout`
- logs com `gs.info`, `gs.warn` e `gs.error`
- resposta JSON padronizada
- separacao entre camada Ajax e camada de integracao
