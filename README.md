# Níveis do Herói

Projeto simples em JavaScript que mostra o **nível de um herói** de acordo com a sua experiência (XP), usando a estrutura `switch`. Feito para praticar lógica de programação e condicionais.

## Como funciona

O código tem duas variáveis no início:

```javascript
let nameHeroi = "Dhovakin"
let experiencia = 5300
```

O `switch(true)` compara a `experiencia` com cada faixa, na ordem. Quando encontra a faixa certa, define o `nivel`, exibe a mensagem no console e encerra com `break`.

### Tabela de níveis

| Experiência (XP) | Nível |
|---|---|
| até 1000 | Ferro |
| 1001 a 2000 | Bronze |
| 2001 a 5000 | Prata |
| 5001 a 7000 | Ouro |
| 7001 a 8000 | Platina |
| 8001 a 9000 | Ascendente |
| 9001 a 10000 | Imortal |
| 10001 ou mais | Radiante |

## Como executar

### Pré-requisito

[Node.js](https://nodejs.org) instalado. Para conferir, rode:

```bash
node -v
```

### Passos

1. Clone o repositório:

   ```bash
   git clone https://github.com/vitorvinah89-cell/desafio-felipao.git
   ```

2. Entre na pasta do projeto:

   ```bash
   cd desafio-felipao
   ```

3. Execute o arquivo:

   ```bash
   node heroi.js
   ```

## Exemplo de saída

Com `experiencia = 5300`:

```
O herói de nome Dhovakin está no nível Ouro
```

## Como testar outros níveis

Altere o valor da variável `experiencia` no início do arquivo, salve e execute `node heroi.js` de novo:

| Valor de `experiencia` | Saída esperada |
|---|---|
| 500 | O herói de nome Dhovakin está no nível Ferro |
| 1500 | O herói de nome Dhovakin está no nível Bronze |
| 3000 | O herói de nome Dhovakin está no nível Prata |
| 6000 | O herói de nome Dhovakin está no nível Ouro |
| 7500 | O herói de nome Dhovakin está no nível Platina |
| 8500 | O herói de nome Dhovakin está no nível Ascendente |
| 9500 | O herói de nome Dhovakin está no nível Imortal |
| 10500 | O herói de nome Dhovakin está no nível Radiante |

## Observações

- O código foi pensado para valores **inteiros** de experiência. Valores decimais que ficam entre duas faixas (por exemplo `1000.5`) e valores que não são números não correspondem a nenhum `case` e **não exibem nada** no console.

## O que este projeto pratica

- Estrutura `switch(true)` com condições
- Uso de `break` para evitar fall-through
- Operadores de comparação e lógicos (`<=`, `>=`, `&&`)
- Concatenação de texto com `console.log`
- Execução de scripts com Node.js

## Autor

Feito por **Vitor Hugo Viana**.
