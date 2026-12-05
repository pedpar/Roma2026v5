# Roma · itinerario e audioguide · 6–9 dicembre 2026

PWA statica in italiano, pronta per GitHub Pages.

## Funzioni
- Programma dettagliato delle quattro giornate.
- Casa/alloggio configurabile in locale e non incluso nel repository.
- Pulsante Google Maps per raggiungere ogni tappa dalla precedente.
- Mappa OpenStreetMap con marker.
- Schede storico-artistiche per i monumenti e le opere principali.
- Immagini cercate su Wikimedia Commons al primo collegamento; verificare la licenza nella pagina del singolo file.
- Audioguide di circa un minuto lette dalla voce italiana disponibile sul dispositivo tramite SpeechSynthesis.
- Checklist salvata sul dispositivo e service worker per consultazione offline.

## Correzione San Pietro in Vincoli
La destinazione è impostata come **Piazza di San Pietro in Vincoli 4/a, 00184 Roma, Italia**. Non è in Piemonte.

## Privacy
L'indirizzo dell'alloggio non è incluso nei file. Inseriscilo da ⚙ Impostazioni: viene conservato nel localStorage del browser.

## Pubblicazione
Carica i file della cartella nella root del repository GitHub e abilita GitHub Pages da Settings → Pages → Deploy from a branch → main → /(root).

## Limiti offline e immagini/audio
Il programma e i testi delle audioguide sono inclusi nel progetto e restano disponibili offline dopo il primo caricamento. La lettura vocale usa la sintesi vocale del dispositivo: richiede un browser compatibile e una voce italiana installata; non è un file MP3 registrato e il comportamento offline dipende dal dispositivo. Le immagini vengono recuperate da Wikimedia Commons quando c'è connessione; l'app mostra i metadati di licenza/autore restituiti da Commons, ma le immagini non sono incorporate nel pacchetto ZIP e non sono garantite offline. Mappe, percorsi Google Maps e ricerca iniziale delle immagini richiedono Internet.

## v4 · Navigazione con coordinate
- `places.js`: coordinate di ogni tappa; il programma in `app.js` non è stato modificato.
- «Vai alla tappa» apre Google Maps con destinazione `lat,lon`; l'origine è la tappa precedente (o l'alloggio, letto dalle Impostazioni). Nelle Impostazioni si può scrivere anche `41.89, 12.49`.
- `node tools/check.js` controlla coordinate, tappe e distanze.
- Audio: se esiste `audio/<id>.mp3` viene riprodotto, altrimenti si usa la voce del dispositivo. Per creare gli MP3: `pip install edge-tts` e `python tools/genera_audio.py`.
