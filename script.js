const definizioni = {
  ia: "Intelligenza artificiale: il campo più ampio. Qualsiasi sistema che svolge compiti che richiedono intelligenza, compresi i sistemi a regole, la ricerca e la pianificazione.",
  ml: "Machine learning: sottoinsieme dell’IA in cui il sistema impara dagli esempi invece di seguire regole scritte a mano. Esempio: un filtro antispam.",
  dl: "Deep learning: machine learning con reti neurali a molti strati. Ha reso possibili il riconoscimento di immagini e voce e la traduzione automatica.",
  llm: "LLM: modello di deep learning addestrato su enormi quantità di testo per generare linguaggio. Esempi: Claude, GPT, Gemini."
};

const pulsanti = document.querySelectorAll("#livelli button");
const riquadro = document.getElementById("definizione");

pulsanti.forEach(function (pulsante) {
  pulsante.addEventListener("click", function () {
    riquadro.textContent = definizioni[pulsante.dataset.livello];

    pulsanti.forEach(function (p) {
      p.classList.remove("attivo");
    });

    pulsante.classList.add("attivo");
  });
});