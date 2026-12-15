# IA, LLM e lavoro: guida di base

Un sito web a pagina singola, in italiano, che spiega in modo semplice cos'è l'intelligenza artificiale, in cosa si differenzia da un LLM e se l'IA sostituirà il lavoro umano.

## Cosa contiene

<<<<<<< Updated upstream
- **Cos'è l'IA**: definizione, IA ristretta e IA generale (AGI).
- **IA vs LLM**: diagramma interattivo a cerchi concentrici (IA, machine learning, deep learning, LLM) e tabella di confronto.
- **Come funzionano gli LLM**: token, Transformer, pre-addestramento, rifinitura, modelli multimodali e agenti.
- **L'IA sostituirà il lavoro?**: tabella sui tipi di compito più o meno esposti, argomenti a favore della sostituzione e dell'affiancamento.
- **Limiti e rischi**: allucinazioni, bias, privacy e copyright, deepfake, sicurezza, impatto ambientale.
- **Breve storia dell'IA** e **glossario**.
=======
- **Prima schermata e numeri chiave**: introduzione con illustrazione animata e una fascia con quattro cifre di riferimento.
- **01 · Come funzionano gli LLM**: token, transformer e attenzione, pre-training e allineamento. Include una semplice demo che sceglie una possibile parola, i limiti dei modelli (allucinazioni, compiacenza, scatola nera) e una FAQ su RAG, finestra di contesto, RLHF/DPO/RLVR e agenti.
- **02 · MCP**: schema del protocollo, numeri di adozione, evoluzione della specifica (fino alla revisione 2026-07-28) e rischi di sicurezza con le buone pratiche.
- **03 · Etica**: otto schede espandibili (allucinazioni, bias, privacy, copyright, deepfake, ambiente, lavoro e minori, responsabilità).
- **04 · Norme**: linea del tempo dell'AI Act con il Digital Omnibus e riquadro sulla legge italiana 132/2025.
- **05 · In pratica**: decalogo sotto forma di checklist.
- **06 · Fonti e limiti** della ricerca.
>>>>>>> Stashed changes

## Struttura del progetto

```
.
├── index.html   # l'intero sito (HTML, CSS e JavaScript in un solo file)
└── README.md
```

> Il file del sito si chiama `ia-llm-lavoro.html`. Rinominalo in `index.html` se vuoi pubblicarlo con GitHub Pages o servizi simili.

## Come usarlo in locale

Non servono installazioni né build. Basta:

1. Scaricare o clonare la repository.
2. Aprire il file HTML con un browser (doppio clic).

In alternativa, per avviare un piccolo server locale:

```bash
python3 -m http.server 8000
```

poi apri `http://localhost:8000`.

## Pubblicazione online

Con **GitHub Pages**:

1. Vai su *Settings → Pages* nella repository.
2. Come sorgente scegli il branch `main` e la cartella `/ (root)`.
3. Dopo qualche minuto il sito sarà online all'indirizzo indicato da GitHub.

Funziona allo stesso modo anche su Netlify, Vercel o Cloudflare Pages.

## Tecnologie

<<<<<<< Updated upstream
- HTML5, CSS3 e JavaScript vanilla, senza framework né dipendenze.
- Font da Google Fonts: *Bricolage Grotesque* e *Newsreader*. Senza connessione il sito usa i font di sistema.
- Diagramma realizzato in SVG.
- Tema chiaro e scuro automatico tramite `prefers-color-scheme`.
- Layout responsive, navigazione da tastiera e rispetto di `prefers-reduced-motion`.

## Personalizzazione

- **Colori**: si modificano nelle variabili CSS in cima al file (`:root`), con valori separati per il tema scuro.
- **Testi**: si trovano direttamente nel markup HTML, sezione per sezione.
- **Definizioni del diagramma**: sono nell'oggetto `data` nello script in fondo alla pagina.
=======
- HTML5, CSS3 e una piccola funzione JavaScript per la demo dei token.
- Font da Google Fonts: *Fraunces* (titoli), *Inter* (testo) e *JetBrains Mono* (etichette). Senza connessione il sito usa i font di sistema.
- Illustrazione dell'orbita e schema MCP realizzati in SVG.
- Tema chiaro e scuro automatico tramite `prefers-color-scheme`.
- Layout responsive, controlli nativi (pulsanti, caselle, `details`) utilizzabili da tastiera e rispetto di `prefers-reduced-motion`.

## Personalizzazione

- **Colori**: sono variabili CSS in cima a `style.css` (`:root`). I valori del tema scuro compaiono due volte: nel blocco `@media (prefers-color-scheme: dark)` e in `:root[data-theme="dark"]`, e vanno aggiornati entrambi.
- **Testi**: si trovano nel markup di `index.html`, sezione per sezione.
- **Schede dell'etica e checklist**: testi direttamente nel markup di `index.html`.
- **Demo dei token**: le parole candidate sono nell'array `parolePossibili` nello script in fondo a `index.html`.
>>>>>>> Stashed changes

## Note sui contenuti

Il sito ha scopo divulgativo. L'intelligenza artificiale cambia in fretta, quindi le informazioni più recenti vanno verificate su fonti affidabili. Sul tema del lavoro il sito non riporta percentuali o stime precise, perché le previsioni degli esperti sono molto divise.

## Licenza

Aggiungi qui la licenza che preferisci (ad esempio MIT) e un file `LICENSE` nella repository.
