# Playbook: do zero ao simulador funcionando

Da pasta vazia até o dedo de robô parando na pena. Cada fase termina com uma conferência.

## O que você vai ter no fim

```
toque-sem-sensor/
├── kit/
│   ├── index.html      página e estilo
│   ├── tato.js         a conta e a decisão de parar
│   ├── simulador.js    desenho e controles
│   └── textos.js       textos PT, EN e ES
└── tests/
    └── tato.test.js
```

```mermaid
flowchart LR
  D[Dedo desce] --> F[Objeto empurra de volta]
  F --> M[Motor faz mais força]
  M --> C[Corrente sobe]
  C --> L{Passou do limite?}
  L -- não --> D
  L -- sim --> P[Para o dedo]
```

## Fase 1: os objetos

Cada objeto é uma mola: fica a uma distância do dedo, empurra tantos gramas por milímetro e aguenta uma força.

| Objeto | Onde encosta | Empurra | Aguenta |
|---|---|---|---|
| Pena | 60 mm | 0,5 g por mm | 8 g |
| Copo de plástico | 45 mm | 20 g por mm | 150 g |
| Porca de aço | 70 mm | 200 g por mm | não estraga |

**Pedido para a IA:** "Crie `kit/tato.js`, que funcione no navegador e no Node, com essa tabela em `OBJETOS`. Escreva `forca(objeto, x)`: zero antes de encostar e, depois, distância vezes gramas por milímetro, até 1.000 g."

**Confira:** a pena em 59 mm dá zero; em 70 mm dá 5 g.

## Fase 2: a corrente

| Mão | Corrente no ar | Soma por grama | Tremor |
|---|---|---|---|
| Leve | 60 mA | 2 mA | até 7 mA |
| Dura | 160 mA | 0,2 mA | até 35 mA |

**Pedido para a IA:** "Escreva `corrente(mao, gramas, acaso)` com essa tabela em `MAOS`. O tremor é a média de três sorteios, para os picos serem raros. Use um sorteio com semente, para repetir a mesma tentativa."

**Confira:** 100 g somam 200 mA na mão leve e 20 mA na dura.

## Fase 3: a decisão

**Pedido para a IA:** "Escreva `sentiu(mao, mA, limite)`, que responde sim quando a corrente passa do normal por mais que o limite. Ela não pode receber o objeto. Escreva `fechar(opções)`: desce 0,2 mm por vez e termina em sentiu, noAr, estragou ou naoSentiu. Escreva `ensaiar(mao, semente)`: 500 medidas no ar, maior tremor mais 20%. Escreva `placar(mao, objeto, limite, n)`."

**Confira:** `node --test tests/tato.test.js`. Os testes que não podem faltar:
1. mão leve, pena, limite 10: 1.000 de 1.000 a tempo;
2. limite 3 para no ar e limite 30 dobra a pena, sempre;
3. mão dura, pena: nenhum limite de 1 a 60 chega a 200 de 1.000.

## Fase 4: o desenho

**Pedido para a IA:** "Desenhe num canvas 2D, sem biblioteca. Em cima, um antebraço com o motor, um cabo amarelo até a ponta e um dedo de duas peças que desce sobre o objeto. Na mão dura, ponha engrenagens entre o motor e o cabo. Embaixo, o gráfico da corrente com a linha do limite tracejada."

**Confira:** abra `kit/index.html?limite=10&demo=1`. O dedo para na pena e a página diz "Sentiu e parou!".

## Fase 5: os controles e os idiomas

- Botões para o objeto e a mão, um controle de arrastar para o limite e o botão de fechar.
- "Deixar o programa escolher" usa `ensaiar`; "Repetir 1.000 vezes" usa `placar`.
- Todo texto fica em `kit/textos.js`, com as mesmas chaves nos três idiomas.

**Confira:** abra em 320 px de largura, sem rolagem para o lado, nos três idiomas.

## Fase 6: publicar

1. Crie o repositório e copie `.github/workflows/pages.yml`.
2. Em Settings → Pages, escolha "GitHub Actions".
3. `git push`. O endereço sai como `https://<sua-conta>.github.io/<repositório>/kit/`.

## O que este projeto não ensina

Não ensina a controlar um motor de verdade. Num robô real, a corrente também muda com a velocidade, a posição do dedo e o atrito, e o limite precisa acompanhar isso.
