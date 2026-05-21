# Record Producer: Car Purchase Offer

## Onde criar

`Service Catalog > Catalog Definitions > Record Producers > New`

## Configuracao

- Name: `Car Purchase Offer`
- Table name: `u_vehicle_purchase`
- Catalog: `Service Catalog`
- Category: `Vehicle Services`
- Portal: publicar no Service Portal padrao ou portal dedicado do Detran
- Short description: `Servico responsavel por realizar ofertas de compra de veiculos.`
- Description: `Informe o carro e o chassi para consultar dados oficiais do veiculo e registrar uma oferta de compra.`

## Imagem/banner

Adicione um banner em **Service Catalog > Catalog Definitions > Maintain Items > Picture**.

Sugestao visual:

- Foto de veiculo em vistoria ou concessionaria.
- Proporcao horizontal.
- Evitar imagem escura ou generica demais.

## Variaveis

| Ordem | Label | Name | Tipo | Obrigatorio | Observacao |
|---:|---|---|---|---|---|
| 100 | Car Name | `car_name` | Single Line Text | Sim | Dispara busca junto com chassi |
| 200 | Car Chassi | `car_chassi` | Single Line Text | Sim | Dispara busca junto com nome |
| 300 | Purchase Offer | `purchase_offer` | Currency | Sim | Deve ser maior que zero |
| 400 | Car Info | `car_info` | HTML ou Multi Line Text | Nao | Read only |
| 500 | Owner | `owner` | Reference `sys_user` | Nao | Read only |
| 600 | UF | `uf` | Single Line Text | Nao | Read only |
| 700 | Brand | `brand` | Single Line Text | Nao | Read only |
| 800 | Model | `model` | Single Line Text | Nao | Read only |
| 900 | Year | `year` | Integer | Nao | Read only |
| 1000 | FIPE Value | `fipe_value` | Decimal | Nao | Read only |

## Catalog UI Policy

Crie uma Catalog UI Policy para deixar read only:

- `car_info`
- `owner`
- `uf`
- `brand`
- `model`
- `year`
- `fipe_value`

## Catalog Client Scripts

Crie dois scripts onChange usando o mesmo conteudo:

- Variable name: `car_name`
- Variable name: `car_chassi`

Script:

`scripts/client-scripts/catalog-auto-fetch-car-data-on-chassi.js`
