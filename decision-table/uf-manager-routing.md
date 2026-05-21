# Decision Table: UF Manager Routing

## Onde criar

`Decision Builder > Decision Tables > New`

## Configuracao

- Name: `UF Manager Routing`
- Application: `Detran Vehicle Purchase`
- Input: `UF`
- Output: `Regional Manager`
- Tipo de saida recomendado: Reference `sys_user` ou String com nome do usuario

## Regra de arquitetura

Use Decision Table no Flow Designer para evitar `if/else`.

## Tabela de UF do desafio

| Entrada | Regiao | Gerente |
|---|---|---|
| AC, AP, AM, PA, RO, RR, TO | Norte | Abraham Lincoln |
| AL, BA, CE, MA, PB, PE, PI, RN, SE | Nordeste | Charles Beckley |
| DF, GO, MT, MS | Centro-Oeste | George Washington |
| ES, MG, RJ, SP | Sudeste | Taylor Vreeland |
| PR, RS, SC | Sul | Megan Burke |

## Saidas

Crie uma linha por UF. Exemplo:

| UF | Regional Manager |
|---|---|
| SP | Taylor Vreeland |
| RJ | Taylor Vreeland |
| BA | Charles Beckley |
| AM | Abraham Lincoln |
| RS | Megan Burke |

## Uso no Flow Designer

1. Depois da aprovacao do proprietario, adicione action **Make a decision**.
2. Decision Table: `UF Manager Routing`.
3. Input `UF`: `Vehicle Purchase.u_uf`.
4. Output `Regional Manager`: usar como aprovador da etapa gerencial.
