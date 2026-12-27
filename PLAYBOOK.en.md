# Playbook: from zero to a working simulator

From an empty folder to a robot finger stopping at the feather. Each phase ends with a check.

## What you will have at the end

```
toque-sem-sensor/
├── kit/
│   ├── index.html      page and style
│   ├── tato.js         the math and the decision to stop
│   ├── simulador.js    drawing and controls
│   └── textos.js       PT, EN and ES text
└── tests/
    └── tato.test.js
```

```mermaid
flowchart LR
  D[Finger goes down] --> F[Object pushes back]
  F --> M[Motor pushes harder]
  M --> C[Current goes up]
  C --> L{Over the limit?}
  L -- no --> D
  L -- yes --> P[Stop the finger]
```

## Phase 1: the objects

Each object is a spring. It sits some distance from the finger, pushes a number of grams per millimeter and withstands a certain force.

| Object | Where it touches | Pushes | Withstands |
|---|---|---|---|
| Feather | 60 mm | 0.5 g per mm | 8 g |
| Plastic cup | 45 mm | 20 g per mm | 150 g |
| Steel nut | 70 mm | 200 g per mm | does not break |

**Request for the AI:** "Create `kit/tato.js`, which works in the browser and in Node, with this table in `OBJETOS`. Write `forca(objeto, x)`: zero before touching and, after that, distance times grams per millimeter, up to 1,000 g."

**Check:** the feather at 59 mm gives zero; at 70 mm it gives 5 g.

## Phase 2: the current

| Hand | Current in the air | Added per gram | Jitter |
|---|---|---|---|
| Light | 60 mA | 2 mA | up to 7 mA |
| Stiff | 160 mA | 0.2 mA | up to 35 mA |

**Request for the AI:** "Write `corrente(mao, gramas, acaso)` with this table in `MAOS`. The jitter is the average of three random draws, so that spikes are rare. Use a seeded random generator, so the same attempt can be repeated."

**Check:** 100 g adds 200 mA in the light hand and 20 mA in the stiff one.

## Phase 3: the decision

**Request for the AI:** "Write `sentiu(mao, mA, limite)`, which answers yes when the current goes above normal by more than the limit. It must not receive the object. Write `fechar(opções)`: it goes down 0.2 mm at a time and ends in sentiu, noAr, estragou or naoSentiu. Write `ensaiar(mao, semente)`: 500 readings in the air, largest jitter plus 20%. Write `placar(mao, objeto, limite, n)`."

**Check:** `node --test tests/tato.test.js`. The tests you cannot leave out:
1. light hand, feather, limit 10: 1,000 out of 1,000 in time;
2. limit 3 stops in the air and limit 30 bends the feather, every time;
3. stiff hand, feather: no limit from 1 to 60 reaches 200 out of 1,000.

## Phase 4: the drawing

**Request for the AI:** "Draw on a 2D canvas, with no library. At the top, a forearm with the motor, a yellow cable to the tip and a two-part finger that comes down on the object. In the stiff hand, put gears between the motor and the cable. At the bottom, the current chart with the limit as a dashed line."

**Check:** open `kit/index.html?lang=en&limite=10&demo=1`. The finger stops at the feather and the page says "It felt it and stopped!".

## Phase 5: the controls and the languages

- Buttons for the object and the hand, a slider for the limit and the button to close the finger.
- "Let the program choose" uses `ensaiar`; "Repeat 1,000 times" uses `placar`.
- All text goes in `kit/textos.js`, with the same keys in all three languages.

**Check:** open it at 320 px wide, with no sideways scrolling, in all three languages.

## Phase 6: publish

1. Create the repository and copy `.github/workflows/pages.yml`.
2. In Settings → Pages, choose "GitHub Actions".
3. `git push`. The address comes out as `https://<your-account>.github.io/<repository>/kit/`.

## What this project does not teach

It does not teach how to control a real motor. In a real robot, the current also changes with speed, finger position and friction, and the limit has to keep up with that.
