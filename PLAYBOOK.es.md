# Playbook: de cero al simulador funcionando

Desde la carpeta vacía hasta el dedo de robot deteniéndose en la pluma. Cada fase termina con una verificación.

## Qué vas a tener al final

```
toque-sem-sensor/
├── kit/
│   ├── index.html      página y estilo
│   ├── tato.js         el cálculo y la decisión de detenerse
│   ├── simulador.js    dibujo y controles
│   └── textos.js       textos PT, EN y ES
└── tests/
    └── tato.test.js
```

```mermaid
flowchart LR
  D[El dedo baja] --> F[El objeto empuja de vuelta]
  F --> M[El motor hace más fuerza]
  M --> C[La corriente sube]
  C --> L{¿Pasó el límite?}
  L -- no --> D
  L -- sí --> P[Detiene el dedo]
```

## Fase 1: los objetos

Cada objeto es un resorte: está a cierta distancia del dedo, empuja tantos gramos por milímetro y aguanta una fuerza.

| Objeto | Dónde lo toca | Empuja | Aguanta |
|---|---|---|---|
| Pluma | 60 mm | 0.5 g por mm | 8 g |
| Vaso de plástico | 45 mm | 20 g por mm | 150 g |
| Tuerca de acero | 70 mm | 200 g por mm | no se daña |

**Pedido para la IA:** "Crea `kit/tato.js`, que funcione en el navegador y en Node, con esta tabla en `OBJETOS`. Escribe `forca(objeto, x)`: cero antes de tocar y, después, distancia por gramos por milímetro, hasta 1000 g."

**Verifica:** la pluma en 59 mm da cero; en 70 mm da 5 g.

## Fase 2: la corriente

| Mano | Corriente en el aire | Suma por gramo | Temblor |
|---|---|---|---|
| Ligera | 60 mA | 2 mA | hasta 7 mA |
| Dura | 160 mA | 0.2 mA | hasta 35 mA |

**Pedido para la IA:** "Escribe `corrente(mao, gramas, acaso)` con esta tabla en `MAOS`. El temblor es el promedio de tres sorteos, para que los picos sean raros. Usa un sorteo con semilla, para repetir el mismo intento."

**Verifica:** 100 g suman 200 mA en la mano ligera y 20 mA en la dura.

## Fase 3: la decisión

**Pedido para la IA:** "Escribe `sentiu(mao, mA, limite)`, que responde sí cuando la corriente supera lo normal por más que el límite. No puede recibir el objeto. Escribe `fechar(opções)`: baja 0.2 mm cada vez y termina en sentiu, noAr, estragou o naoSentiu. Escribe `ensaiar(mao, semente)`: 500 mediciones en el aire, el mayor temblor más 20%. Escribe `placar(mao, objeto, limite, n)`."

**Verifica:** `node --test tests/tato.test.js`. Las pruebas que no pueden faltar:
1. mano ligera, pluma, límite 10: 1.000 de 1.000 a tiempo;
2. el límite 3 detiene en el aire y el límite 30 dobla la pluma, siempre;
3. mano dura, pluma: ningún límite de 1 a 60 llega a 200 de 1.000.

## Fase 4: el dibujo

**Pedido para la IA:** "Dibuja en un canvas 2D, sin bibliotecas. Arriba, un antebrazo con el motor, un cable amarillo hasta la punta y un dedo de dos piezas que baja sobre el objeto. En la mano dura, pon engranajes entre el motor y el cable. Abajo, la gráfica de la corriente con la línea del límite punteada."

**Verifica:** abre `kit/index.html?lang=es&limite=10&demo=1`. El dedo se detiene en la pluma y la página dice "¡Lo sintió y se detuvo!".

## Fase 5: los controles y los idiomas

- Botones para el objeto y la mano, un control deslizante para el límite y el botón de cerrar.
- "Dejar que el programa elija" usa `ensaiar`; "Repetir 1.000 veces" usa `placar`.
- Todo el texto está en `kit/textos.js`, con las mismas claves en los tres idiomas.

**Verifica:** abre con 320 px de ancho, sin desplazamiento hacia los lados, en los tres idiomas.

## Fase 6: publicar

1. Crea el repositorio y copia `.github/workflows/pages.yml`.
2. En Settings → Pages, elige "GitHub Actions".
3. `git push`. La dirección queda como `https://<tu-cuenta>.github.io/<repositorio>/kit/`.

## Lo que este proyecto no enseña

No enseña a controlar un motor de verdad. En un robot real, la corriente también cambia con la velocidad, la posición del dedo y la fricción, y el límite tiene que ajustarse a eso.
