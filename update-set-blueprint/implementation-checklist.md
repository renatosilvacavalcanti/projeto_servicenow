# Update Set Checklist - Detran Vehicle Purchase

## Preparacao

- [ ] Criar Update Set `Detran Vehicle Purchase - Initial Enterprise Build`
- [ ] Criar scoped application `Detran Vehicle Purchase`
- [ ] Confirmar escopo `x_snc_detran_vehicle`

## Data Model

- [ ] Criar tabela `u_vehicle_purchase`
- [ ] Criar todos os campos obrigatorios
- [ ] Criar campos enterprise recomendados
- [ ] Habilitar Activity Stream
- [ ] Habilitar attachments
- [ ] Criar choices de status e aprovacao

## Portal e Catalogo

- [ ] Criar portal ou publicar no `/sp`
- [ ] Criar Record Producer `Car Purchase Offer`
- [ ] Criar variaveis
- [ ] Adicionar imagem/banner
- [ ] Criar Catalog UI Policy para campos read only
- [ ] Criar Catalog Client Scripts onChange para `car_name` e `car_chassi`

## Integracao

- [ ] Criar propriedades de integracao, se nao usar valores do desafio
- [ ] Criar Script Include `VehicleIntegrationUtils`
- [ ] Criar Script Include client-callable `VehiclePurchaseAjax`
- [ ] Testar REST externo com nome e chassi

## Flow e Decision

- [ ] Criar Decision Table `UF Manager Routing`
- [ ] Criar Flow `Vehicle Purchase Approval Flow`
- [ ] Configurar aprovacao do proprietario
- [ ] Configurar consulta da Decision Table
- [ ] Configurar aprovacao do gerente regional

## Regras e UI

- [ ] Criar Business Rule `DVP - Assign Owner On Create`
- [ ] Criar Business Rule `DVP - Validate Vehicle Purchase`
- [ ] Criar Business Rule `DVP - Update Purchase Status`
- [ ] Criar UI Policy `DVP - Show Bank Data On Owner Approval`
- [ ] Criar UI Policy `DVP - Lock Approved Purchase`

## Seguranca

- [ ] Criar roles
- [ ] Criar ACL de comprador
- [ ] Criar ACL de proprietario
- [ ] Criar ACL de gerente
- [ ] Criar ACL admin
- [ ] Testar com impersonate

## Diferenciais

- [ ] Criar Dashboard
- [ ] Criar relatorios
- [ ] Criar SLA
- [ ] Validar historico de aprovacao
- [ ] Validar comentarios
- [ ] Validar upload de anexos

## API

- [ ] Criar Scripted REST API `Detran Purchase API`
- [ ] Criar resource `GET /purchase`
- [ ] Criar resource `POST /purchase`
- [ ] Testar via REST API Explorer

## Entrega

- [ ] Executar plano de testes
- [ ] Preview Update Set
- [ ] Corrigir conflitos
- [ ] Commit Update Set
