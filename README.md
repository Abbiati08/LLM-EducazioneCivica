# IA, LLM e lavoro: guida di base

Un sito web a pagina singola, in italiano, che spiega in modo semplice cos'è l'intelligenza artificiale, in cosa si differenzia da un LLM e se l'IA sostituirà il lavoro umano.

## Cosa contiene

- **Cos'è l'IA**: definizione, IA ristretta e IA generale (AGI).
- **IA vs LLM**: diagramma interattivo a cerchi concentrici (IA, machine learning, deep learning, LLM) e tabella di confronto.
- **Come funzionano gli LLM**: token, Transformer, pre-addestramento, rifinitura, modelli multimodali e agenti.
- **L'IA sostituirà il lavoro?**: tabella sui tipi di compito più o meno esposti, argomenti a favore della sostituzione e dell'affiancamento.
- **Limiti e rischi**: allucinazioni, bias, privacy e copyright, deepfake, sicurezza, impatto ambientale.
- **Breve storia dell'IA** e **glossario**.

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

- HTML5, CSS3 e JavaScript vanilla, senza framework né dipendenze.
- Font da Google Fonts: *Bricolage Grotesque* e *Newsreader*. Senza connessione il sito usa i font di sistema.
- Diagramma realizzato in SVG.
- Tema chiaro e scuro automatico tramite `prefers-color-scheme`.
- Layout responsive, navigazione da tastiera e rispetto di `prefers-reduced-motion`.

## Personalizzazione

- **Colori**: si modificano nelle variabili CSS in cima al file (`:root`), con valori separati per il tema scuro.
- **Testi**: si trovano direttamente nel markup HTML, sezione per sezione.
- **Definizioni del diagramma**: sono nell'oggetto `data` nello script in fondo alla pagina.

## Note sui contenuti

Il sito ha scopo divulgativo. L'intelligenza artificiale cambia in fretta, quindi le informazioni più recenti vanno verificate su fonti affidabili. Sul tema del lavoro il sito non riporta percentuali o stime precise, perché le previsioni degli esperti sono molto divise.

## Licenza

Aggiungi qui la licenza che preferisci (ad esempio MIT) e un file `LICENSE` nella repository.
