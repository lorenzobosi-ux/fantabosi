# World Cup 2026 Bracket Predictor

MVP completo per creare una webapp di pronostico del tabellone dei Mondiali 2026.

## Funzioni incluse

- Home page
- Inserimento del nome del partecipante
- Predictor completo
- Ordinamento dei 12 gironi
- Selezione delle 8 migliori terze
- Tabellone a eliminazione diretta da 32 squadre
- Campione finale
- Esportazione finale in file Excel `.xlsx`
- Reset del bracket
- Dati squadre modificabili da un unico file

## Installazione

```bash
npm install
npm run dev
```

Poi apri:

```bash
http://localhost:3000
```

## Dove modificare squadre e gironi

Apri:

```bash
src/data/tournament.js
```

Modifica l'oggetto `groups`.

## Dove viene salvato il bracket

Questa versione non usa `localStorage` e non salva dati nel browser.
Alla fine del percorso puoi scaricare un file Excel `.xlsx` contenente:

- nome del partecipante;
- classifica dei gironi;
- migliori terze selezionate;
- tabellone a eliminazione diretta;
- vincitrice finale;
- dati grezzi della previsione per eventuali importazioni future.

Per salvare tutto automaticamente su un archivio condiviso servirebbe aggiungere Supabase, Firebase o un backend API.
Questa versione è volutamente un MVP senza login e senza server.
