# Etapa 3 - Service Portal e Record Producer

## Service Portal

Use o portal padrao `/sp` ou crie um portal dedicado:

`Service Portal > Portals > New`

- Title: `Detran Vehicle Portal`
- URL suffix: `detran`
- Homepage: pagina com widget de catalogo ou categoria de servicos veiculares

## Record Producer

Crie em:

`Service Catalog > Catalog Definitions > Record Producers > New`

Blueprint:

`catalog/car-purchase-offer-record-producer.md`

Script do producer:

`catalog/record-producer-script.js`

## Item

- Name: `Car Purchase Offer`
- Description: `Servico responsavel por realizar ofertas de compra de veiculos.`
- Table: `u_vehicle_purchase`
- Categoria sugerida: `Vehicle Services`
- Publicar no Service Portal

## UX moderna

Recomendacoes:

- Banner horizontal com veiculo realista.
- Descricao curta e direta.
- Campos de retorno em read only.
- Mensagens de validacao proximas ao campo.
- `Car Info` como HTML/read only para mostrar resumo do carro.

## Variaveis principais

- `car_name`
- `car_chassi`
- `purchase_offer`
- `car_info`

Variaveis de preenchimento automatico:

- `owner`
- `uf`
- `brand`
- `model`
- `year`
- `fipe_value`
