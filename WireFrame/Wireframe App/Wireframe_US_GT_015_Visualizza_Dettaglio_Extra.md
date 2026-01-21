# US-GT-015: Visualizza Dettaglio Extra

**ID:** US-GT-015
**Titolo:** Visualizza Dettaglio Extra
**Attore:** Guida Turistica

**Descrizione:**
Come Guida Turistica, voglio poter visualizzare il dettaglio dei servizi extra associati a un servizio specifico, in modo da avere una visione chiara e riepilogativa di tutti i costi aggiuntivi e delle opzioni incluse.

**Pre-condizioni:**
- L'utente deve essere autenticato nell'applicazione.
- L'utente si trova nella schermata di dettaglio di un servizio.
- Al servizio sono associati uno o più servizi extra.

**Scenario Principale:**
1. L'utente preme il pulsante "Visualizza dettaglio extra" nella schermata di dettaglio del servizio.
2. Il sistema apre una nuova schermata contenente l'elenco dei servizi extra.
3. La schermata mostra una tabella con i dettagli dei servizi extra, come da wireframe `09_Wireframe_US_BO_025_GestioneExtra.drawio`. Le colonne della tabella sono:
    - **Nome Extra:** Il nome del servizio extra.
    - **Prezzo:** Il prezzo del servizio extra.
    - **Note:** Eventuali note aggiuntive.
4. Tutti i campi nella schermata sono in sola lettura.
5. L'utente preme il pulsante "Torna al servizio".
6. Il sistema chiude la schermata di dettaglio degli extra e torna alla schermata di dettaglio del servizio precedente.

**Post-condizioni:**
- L'utente ha visualizzato il dettaglio dei servizi extra.
- L'utente è tornato alla schermata di dettaglio del servizio.

**Note:**
- La schermata non è una modale, ma una pagina a sé stante.
- Il design della tabella deve seguire quanto definito nel file `09_Wireframe_US_BO_025_GestioneExtra.drawio`.
