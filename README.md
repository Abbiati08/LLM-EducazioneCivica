# LLM, MCP ed etica dell'AI: la guida

Un sito web a pagina singola, in italiano, che spiega come funzionano i modelli linguistici (LLM), cos'è il Model Context Protocol (MCP) e quali sono i temi etici e normativi dell'intelligenza artificiale, con riferimento all'AI Act europeo e alla legge italiana 132/2025.

I contenuti sono aggiornati al 14 dicembre 2026.

## Cosa contiene

<<<<<<< HEAD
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
=======
- **Prima schermata e numeri chiave**: introduzione con illustrazione animata e una fascia con quattro cifre di riferimento.
- **01 · Come funzionano gli LLM**: token, transformer e attenzione, pre-training e allineamento. Include una demo interattiva della previsione del token successivo, con slider della temperatura, i limiti dei modelli (allucinazioni, compiacenza, scatola nera) e una FAQ su RAG, finestra di contesto, RLHF/DPO/RLVR e agenti.
- **02 · MCP**: schema del protocollo, numeri di adozione, evoluzione della specifica (fino alla revisione 2026-07-28) e rischi di sicurezza con le buone pratiche.
- **03 · Etica**: otto schede selezionabili (allucinazioni, bias, privacy, copyright, deepfake, ambiente, lavoro e minori, responsabilità).
- **04 · Norme**: linea del tempo dell'AI Act con il Digital Omnibus e riquadro sulla legge italiana 132/2025.
- **05 · In pratica**: decalogo sotto forma di checklist con barra di avanzamento.
- **06 · Fonti e limiti** della ricerca.
>>>>>>> main

## Struttura del progetto

```
.
├── index.html   # struttura, contenuti e JavaScript
├── style.css    # tutto lo stile (colori, layout, animazioni)
└── README.md
```

`style.css` deve restare nella stessa cartella di `index.html`, perché la pagina lo carica con un collegamento relativo.

## Come usarlo in locale

Non servono installazioni né build. Basta:

1. Scaricare o clonare la repository.
2. Aprire `index.html` con un browser (doppio clic).

In alternativa, per avviare un piccolo server locale:

```bash
python3 -m http.server 8000
```

poi apri `http://localhost:8000`.

## Pubblicazione online

Il file principale si chiama già `index.html`, quindi il sito è pronto per la pubblicazione. Con **GitHub Pages**:

1. Vai su *Settings → Pages* nella repository.
2. Come sorgente scegli il branch `main` e la cartella `/ (root)`.
3. Dopo qualche minuto il sito sarà online all'indirizzo indicato da GitHub.

Funziona allo stesso modo anche su Netlify, Vercel o Cloudflare Pages.

## Tecnologie

<<<<<<< Updated upstream
- HTML5, CSS3 e JavaScript vanilla, senza framework né dipendenze.
- Font da Google Fonts: *Fraunces* (titoli), *Inter* (testo) e *JetBrains Mono* (etichette). Senza connessione il sito usa i font di sistema.
- Illustrazione dell'orbita e schema MCP realizzati in SVG.
- Tema chiaro e scuro automatico tramite `prefers-color-scheme`, con un pulsante (◐) nel menu per cambiarlo. La scelta non viene salvata.
- Layout responsive, controlli nativi (pulsanti, caselle, `details`) utilizzabili da tastiera e rispetto di `prefers-reduced-motion`.

## Personalizzazione

<<<<<<< HEAD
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
=======
- **Colori**: sono variabili CSS in cima a `style.css` (`:root`). I valori del tema scuro compaiono due volte: nel blocco `@media (prefers-color-scheme: dark)` e in `:root[data-theme="dark"]`, e vanno aggiornati entrambi.
- **Testi**: si trovano nel markup di `index.html`, sezione per sezione.
- **Schede dell'etica**: sono nell'array `T` nello script in fondo a `index.html`.
- **Checklist**: le voci sono nell'array `C`, nello stesso script.
- **Demo dei token**: le parole candidate e i loro punteggi sono negli array `W` e `L`.
>>>>>>> main

## Note sui contenuti

Il sito ha scopo divulgativo e non costituisce consulenza legale. Specifiche tecniche (come le revisioni di MCP) e scadenze normative cambiano in fretta: vanno verificate sulle fonti ufficiali, elencate in fondo alla pagina. Le cifre sui casi giudiziari provengono prevalentemente da fonti statunitensi, e le spiegazioni tecniche semplificano molti dettagli.

## Licenza

Aggiungi qui la licenza che preferisci (ad esempio MIT) e un file `LICENSE` nella repository.