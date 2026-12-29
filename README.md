# Shelfie

[Italiano](#italiano) | [English](#english)

![Shelfie: home, shopping list and recipes](screenshot.png)

**App: https://giulsms94.github.io/shelfie/**

## Italiano

Shelfie tiene il conto di quello che hai in casa: frigo, freezer, dispensa e prodotti per lavare. Quando qualcosa sta per finire, lo mette da sola nella lista della spesa. È una pagina web pensata per l’iPhone: niente account, niente pubblicità, niente abbonamenti.

### Cosa fa
- **Scorte**: quantità, soglia sotto cui ricomprare, scadenze. Puoi scrivere o dettare un elenco intero in un colpo solo.
- **Lista della spesa**: si riempie da sola. Spunti un prodotto e torna tra le scorte.
- **Da usare presto**: quello che scade nei prossimi 3 giorni, in cima.
- **Ricette**: tre proposte con quello che hai, partendo da ciò che scade prima. Le scrive Gemini con una tua chiave gratuita, oppure copi la richiesta e la incolli nell’AI che preferisci.
- **Conta un piatto**: calorie e macro calcolati nell’app, senza AI.
- **Italiano e inglese**, tema chiaro e scuro, funziona anche senza rete.

### Come si installa su iPhone
1. Apri il link dell’app in Safari.
2. Tocca Condividi, poi “Aggiungi alla schermata Home”.
3. Apri Shelfie dalla nuova icona.

### Privacy
I dati restano nel tuo telefono: non c’è un server e nessuno li raccoglie. L’unica eccezione sono le ricette: se le chiedi, l’elenco del cibo che hai e le cose da evitare che hai scritto vengono inviati a Google Gemini. Secondo i [termini di Google](https://ai.google.dev/gemini-api/terms), con il piano gratuito questi testi possono servire a migliorare i suoi prodotti, tranne per chi si trova nello Spazio economico europeo, in Svizzera o nel Regno Unito. La chiave di Gemini resta sul telefono e non entra nel backup.

Visto che i dati stanno solo lì, **fai ogni tanto un backup** da Impostazioni. Se elimini l’icona dalla schermata Home, i dati si cancellano.

### Limiti
Ricette e macro sono stime scritte da un’AI o basate su valori medi: controlla le cotture e, se hai allergie, le etichette.

### File
| File | A cosa serve |
|---|---|
| `index.html` | tutta l’app |
| `sw.js` | la fa funzionare senza rete |
| `manifest.json`, `icon-*.png` | nome e icona sulla schermata Home |
| `gabarito-*.woff2`, `OFL.txt` | il carattere e la sua licenza |

### Diritti
© 2026 GiulsMs94. Tutti i diritti riservati. Il codice, i testi e la grafica di Shelfie si possono leggere qui, ma non copiare, modificare, ridistribuire o riutilizzare senza un permesso scritto. Fa eccezione il carattere Gabarito, che non è mio e mantiene la sua licenza (`OFL.txt`).

## English

Shelfie keeps track of what you have at home: fridge, freezer, pantry and cleaning products. When something runs low, it goes onto the shopping list by itself. It is a web page made for iPhone: no account, no ads, no subscriptions.

### What it does
- **Stock**: amounts, a “buy again” threshold, expiry dates. Type or dictate a whole list in one go.
- **Shopping list**: fills up by itself. Tick a product and it goes back into your stock.
- **Use soon**: what expires in the next 3 days, at the top.
- **Recipes**: three ideas from what you have, starting with what expires first. Gemini writes them with your own free key, or you copy the request into the AI you prefer.
- **Count a dish**: calories and macros worked out in the app, no AI.
- **Italian and English**, light and dark theme, works offline.

### Install it on iPhone
1. Open the app link in Safari.
2. Tap Share, then “Add to Home Screen”.
3. Open Shelfie from the new icon.

### Privacy
Your data stays on your phone: there is no server and nobody collects it. Recipes are the one exception: if you ask for them, the list of food you have and the things to avoid that you wrote are sent to Google Gemini. Under [Google’s terms](https://ai.google.dev/gemini-api/terms), text sent on the free plan may be used to improve its products, except for people in the European Economic Area, Switzerland or the UK. The Gemini key stays on the phone and is not in the backup.

Since the data lives only there, **make a backup now and then** from Settings. If you delete the icon from the Home Screen, the data is erased.

### Limits
Recipes and macros are estimates written by an AI or based on average values: check cooking times and, if you have allergies, the labels.

### Files
| File | What it is for |
|---|---|
| `index.html` | the whole app |
| `sw.js` | makes it work offline |
| `manifest.json`, `icon-*.png` | name and icon on the Home Screen |
| `gabarito-*.woff2`, `OFL.txt` | the font and its licence |

### Rights
© 2026 GiulsMs94. All rights reserved. You can read Shelfie’s code, texts and graphics here, but not copy, modify, redistribute or reuse them without written permission. The Gabarito font is the exception: it is not mine and keeps its own licence (`OFL.txt`).

---

Font: [Gabarito](https://github.com/naipefoundry/gabarito), SIL Open Font License 1.1.
