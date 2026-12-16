# LLM, MCP ed etica dell’AI: la guida

Sito a pagina singola, in italiano, che spiega come funzionano i modelli linguistici (LLM), cos’è il Model Context Protocol (MCP) e quali sono i temi etici e normativi dell’intelligenza artificiale, con riferimento all’AI Act europeo e alla legge italiana 132/2025. Contenuti aggiornati al 14 dicembre 2026.

## Pubblicarlo su GitHub Pages

Il sito già compilato è in `docs/index.html`, quindi non serve alcuna installazione.

1. Carica tutto il contenuto di questa cartella nella tua repository.
2. Vai su *Settings → Pages*.
3. In *Build and deployment* scegli *Deploy from a branch*, branch `main` e cartella `/docs`.
4. Dopo qualche minuto il sito sarà online all’indirizzo indicato da GitHub.

## Modificarlo

Servono [Node.js](https://nodejs.org) 20 o superiore.

```bash
npm install
npm run dev      # server locale con ricarica automatica
npm run build    # ricrea docs/index.html
```

Dopo ogni modifica esegui `npm run build` e carica di nuovo la cartella `docs`.

## Struttura

```
.
├── index.html        # pagina di partenza (font, meta, icona)
├── src/
│   ├── App.jsx       # struttura e comportamento della pagina
│   ├── content.json  # testi: schede, schede etica, checklist, linea del tempo, fonti
│   ├── app.css       # stile (colori nelle variabili in cima)
│   ├── Globe.jsx     # globo 3D di nodi neurali (three.js)
│   ├── Loader.jsx    # caricamento iniziale animato
│   ├── Cursor.jsx    # cursore personalizzato
│   ├── Logo.jsx      # logo
│   └── rb/           # componenti React Bits usati
└── docs/index.html   # sito compilato (file unico)
```

## Tecnologie

- React e Vite, compilati in un unico file con vite-plugin-singlefile.
- GSAP (animazioni e ScrollTrigger) e Lenis (scorrimento morbido).
- three.js per il globo 3D.
- Componenti da [React Bits](https://github.com/DavidHDev/react-bits): Galaxy, DecryptedText, ScrollFloat, ScrambledText, SpotlightCard. Controlla la licenza di React Bits prima di un uso commerciale.
- Font da Google Fonts: Syne e Newsreader. Senza connessione il sito usa i font di sistema.
- Con "riduci animazioni" attivo nel sistema, caricamento e movimenti vengono disattivati.

## Note sui contenuti

Il sito ha scopo divulgativo e non costituisce consulenza legale. Specifiche tecniche (come le revisioni di MCP) e scadenze normative cambiano in fretta: vanno verificate sulle fonti ufficiali, elencate in fondo alla pagina. Le cifre sui casi giudiziari provengono prevalentemente da fonti statunitensi e le spiegazioni tecniche semplificano molti dettagli.

## Licenza

Aggiungi qui la licenza che preferisci e un file `LICENSE` nella repository.
