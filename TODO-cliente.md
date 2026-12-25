# Da chiedere al cliente

Dati mancanti o da confermare. Nelle pagine non compare alcun segnaposto: ciò che manca è stato omesso. Per ogni voce è indicato dove andrà inserito il dato.

## Dati aziendali

Tutti i dati aziendali si cambiano in un solo file, `src/config/azienda.ts`.

- [ ] **Numero civico della sede.** Il sito attuale scrive «Via Avenza 24»; sede legale e scheda Google riportano «Via Avenza» senza civico; la pagina rivenditori Ponzio «Via Avenza SNC». Nell'anteprima: «Via Avenza, 00148 Roma (RM)». Compare in footer, Contatti, Azienda, Privacy, dati strutturati, link a Google Maps.
- [ ] **Nome.** La ragione sociale è «Giannini S.r.l.», ma oggi il nome compare in altre tre forme: «Giannini srl» (title del sito), «Giannini infissi srl» (footer e informativa), «Gianniniinfissi • Area Ponzio» (scheda Google). L'anteprima usa «Giannini Infissi» come marchio e «Giannini S.r.l.» nei dati societari. Una volta confermati, nome e indirizzo vanno resi identici su sito, scheda Google e pagina rivenditori Ponzio.
- [ ] **Dati societari obbligatori.** La pagina `/dati-societari/` riporta ragione sociale, sede legale, partita IVA, REA, capitale sociale e PEC; il footer tiene ragione sociale, sede e partita IVA, perché la partita IVA deve comparire nella home page. Mancano, e l'art. 2250 c.c. li richiede: ufficio del Registro delle imprese e numero di iscrizione (di norma il codice fiscale), codice fiscale se diverso dalla partita IVA, capitale effettivamente versato, eventuale socio unico o stato di liquidazione. La scelta di spostare i dati in una pagina dedicata va fatta confermare dal commercialista.
- [ ] **Capitale sociale.** € 10.330 è un dato del 2024: va confermato. Va indicato anche se è «interamente versato» (per ora la dicitura non è scritta). Footer.
- [ ] **Orari.** Il sito indica 07:30–17, sabato e domenica chiuso. Un elenco di terzi riporta una pausa (07:30–13:00 e 14:00–17:00). Servono orari esatti, pausa pranzo e orari dello showroom, se diversi. Footer, Contatti, dati strutturati.
- [ ] **Email su dominio aziendale** al posto di `gianninisrl94@libero.it`. Tutti i pulsanti «Scrivici» e «Richiedi preventivo».
- [ ] **Numero WhatsApp**, se esiste. Barra mobile e Contatti.
- [ ] **Numero di persone in squadra** (il sito attuale dice 5) e **superficie** (circa 300 m²): dati del 2018, da confermare. Home e Azienda.

## Contenuti da approvare

- [ ] **Testi delle pagine prodotto.** Riscritti a partire dai testi attuali. Da rileggere soprattutto le tabelle tecniche di Porte blindate, Grate di sicurezza e Persiane in ferro.
- [ ] **Guida «Infissi in alluminio o in PVC: come scegliere»** (`/guide/alluminio-o-pvc/`): testo tecnico generale scritto per l'anteprima, da far rileggere.
- [ ] **Guida «Come scegliere una porta blindata»** (`/guide/come-scegliere-porta-blindata/`): da far rileggere. Cita le classi della norma UNI EN 1627 in generale, senza attribuirle ai prodotti Giannini.
- [ ] **Guida «Manutenzione dei serramenti»** (`/guide/manutenzione-serramenti/`): da far rileggere.
- [ ] **News del 2018.** Cinque notizie su Ponzio e Area Ponzio sono state riportate dal vecchio sito, riscritte e con la data originale (`/news/`). Sono tutte del 2018: servono notizie recenti, altrimenti la sezione in primo piano mostra un sito fermo. Da confermare anche la data della notizia su RDS (il vecchio sito la datava 30 aprile 2018, la campagna è del 17–29 settembre).
- [ ] **Area Ponzio.** La pagina `/area-ponzio/` elenca le serie viste sul vecchio sito (NT e WS per le finestre, SL e SS per gli scorrevoli, i tipi di persiana). Da confermare cosa è davvero esposto in showroom oggi e cosa sia la linea «Ponzio 100» (BS, GL, LX), presente sul vecchio sito senza descrizione e per ora non citata. Servono foto dello showroom: l'unica disponibile è larga 370 px.
- [ ] **Scorrevoli alzanti.** La pagina Scorrevoli cita l'alzante scorrevole tra le versioni (il catalogo attuale include il sistema Ponzio SL 1600 TT). Da confermare che sia a listino.
- [ ] **Vetrine e portoni condominiali.** Il sito attuale ha solo due foto e nessun testo: la pagina è scritta su basi generali. Servono conferma dei materiali (alluminio, profili in acciaio) e qualche dettaglio in più.
- [ ] **Ringhiere e cancelli.** Confermare che motorizzazione e parapetti in vetro rientrino tra i lavori offerti.
- [ ] **Indicazioni stradali.** In Contatti c'è solo «traversa di Via della Magliana, vicino all'autostrada Roma–Fiumicino». Aggiungere parcheggio, mezzi pubblici, citofono.

## Dati che mancano del tutto (oggi omessi)

- [ ] **Certificazioni, garanzie, classi antieffrazione** dichiarabili per porte blindate, grate e persiane. Andranno nelle tabelle tecniche delle pagine Sicurezza e in una sezione dedicata in Azienda.
- [ ] **Valori di isolamento** (trasmittanza, abbattimento acustico) dei sistemi effettivamente proposti. Tabelle di Finestre in alluminio, Scorrevoli e PVC.
- [ ] **Marca e modello dei profili in PVC.** Pagina Infissi in PVC.
- [ ] **Zone servite** attorno a Roma. Home, Contatti, pagine prodotto.
- [ ] **Finanziamenti e detrazioni.** Stato attuale e condizioni da comunicare. Oggi il sito non ne parla; la vecchia pagina sui finanziamenti non è stata migrata. Possibile sezione in Contatti o pagina dedicata.
- [ ] **Numero di recensioni.** La home mostra «78 recensioni» con la data del rilevamento (23 dicembre 2026): è un dato scritto in `src/config/azienda.ts`, da aggiornare a mano. Per averlo aggiornato da solo a ogni pubblicazione servono una chiave dell'API Google Places del cliente e una pubblicazione periodica. L'immagine mostra cinque stelle piene: va cambiata se la valutazione scende sotto 5.
- [ ] **Link alle recensioni.** «Leggi le recensioni» e «Lascia una recensione» usano l'identificativo Google ricavato dalla scheda condivisa. Da provare con un account Google, e da sostituire con il link breve ufficiale del Profilo dell'attività se il cliente lo fornisce.
- [ ] **Recensioni autorizzate.** La home mostra solo la valutazione complessiva (5,0 su 78, rilevata il 23 dicembre 2026) con link alla scheda. Servono i testi che il cliente autorizza a riportare. Il dato è in `src/config/azienda.ts` e va aggiornato prima del lancio.
- [ ] **Realizzazioni: zona, anno e prodotto installato.** I campi esistono ma sono vuoti per tutte le 19 schede. File in `src/content/realizzazioni/`.
- [ ] **Realizzazioni in PVC.** Non ce ne sono: la pagina Infissi in PVC non ha la sezione «Realizzazioni collegate».

## Immagini

- [ ] **Logo vettoriale originale** (SVG, AI o PDF). Gli SVG in uso (`logo-giannini.svg` e `logo-giannini-simbolo.svg`) sono ricalcati dal PNG `gianninifont2.png` da 704×285: fedeli, ma non sono il disegno originale. Intestazione, favicon, dati strutturati.
- [ ] **Fotografie ad alta risoluzione** di lavori, officina e squadra. Molte foto attuali sono piccole (anche 300–500 px di lato) e sul sito nuovo, più grande, sgranano.
- [ ] **Foto di lavori propri.** Alcune immagini del portfolio attuale sembrano foto di catalogo e non di lavori eseguiti: zanzariere, veranda, parapetti in vetro, vetrata d'ingresso usata in apertura della home, finestre in PVC. Vanno confermate una per una o sostituite. In attesa, le schede non dichiarano luogo né anno.
- [ ] **Siti dei partner.** Ogni logo rimanda al sito del fornitore (elenco in `src/config/partner.ts`). Da confermare: Area Ponzio punta allo stesso sito di Ponzio, perché non ho trovato una pagina dedicata; Ind.i.a. punta ad arteferro.com, ma il sito indica che il gruppo oggi si chiama Gonzato Group.
- [ ] **Foto da Instagram.** Nove realizzazioni usano foto prese dal profilo Instagram (elenco in `docs/inventario.md`). Titoli e categorie sono descrizioni di ciò che si vede: servono conferma, anno e zona, e se possibile gli originali. Da chiarire in particolare «Persiane a quattro ante con pensilina» (materiale delle persiane; la pensilina è opera dell'azienda?) e le pareti vetrate interne, oggi sotto «Infissi». Il profilo ha 175 post: ne sono stati guardati circa 50. Non importate: la vetrina del 22 novembre 2023 (riflesso di chi fotografa e nome del negozio), la scala del 4 settembre 2024 (scritta sovrapposta e persone riconoscibili), la villetta del 4 agosto 2022 (non è chiaro quali elementi siano opera dell'azienda), i video.
- [ ] **Foto dell'officina e delle persone.** Non ce ne sono; servirebbero per Home e Azienda.
- [ ] **Loghi dei partner.** L'elenco è sceso da 16 a 11 marchi (Ponzio, Area Ponzio, Romana Ponzio, Cisa, Mottura, Cipierre, Disec, Secco Sistemi, Farglass, Ind.i.a., Würth). Tolti perché cambiati o non rintracciabili: Kaba (oggi dormakaba), Tropex Design (oggi Reguitti Inox), ProFamily, Converting & Ferro, MAS. Da confermare: che gli undici siano rapporti ancora attivi e se qualcuno dei cinque vada rimesso con il marchio attuale. Sette loghi sono ricalcati da immagini (elenco in `docs/inventario.md`): se possibile, chiedere ai fornitori i file vettoriali ufficiali, in particolare Cipierre, che oggi usa un logo diverso.

## Per la produzione

- [ ] Quale proprietà Google Analytics 4 conservare (`G-9MQ44XPMVF` o `G-JF3Y092VPN`), se si vogliono statistiche. Comporta banner di consenso e informativa.
- [ ] Informativa privacy e cookie policy definitive, scritte da un consulente. La pagina `/privacy/` attuale vale solo per l'anteprima.
- [ ] Chi aggiornerà il sito dopo il lancio.

## Sistemi Ponzio nella scheda tecnica

Pagine `/infissi/finestre-alluminio/`, `/infissi/scorrevoli/` (sezione «Sistemi disponibili») e `/infissi/persiane-avvolgibili-zanzariere/` (sezione «Tipi di persiana»). Dati e immagini vengono dalle schede del vecchio sito (2018).

- **Diritti sulle immagini**: spaccati e sezioni sono materiale di catalogo Ponzio. Serve la conferma che il rivenditore può pubblicarli; meglio ancora, chiedere a Ponzio il kit per i rivenditori con originali ad alta risoluzione.
- **Serie ancora a catalogo**: verificare che le 14 serie (NT 50, NT 52 TT, NT 60 F, NT 60 TT, NT 65 TT, NT 75 TT HI, WS 45, WS 45 TT, WS 55 TT, WS 65 THI, WS 65 THI AS, WS 73 TT, WS 73 TT AS, WS 75 THI) siano tutte ancora in produzione e che le prestazioni siano quelle attuali.
- **NT 60 F**: sul vecchio sito non ha né scheda tecnica né prestazioni. Compare con i soli disegni.
- **NT 65 TT**: il vecchio sito riporta per il vetro lo stesso valore dell'infisso («Uw = 1,07 con vetro Ug = 1,07»), quasi certamente un refuso. Il valore del vetro non viene mostrato finché non è confermato.
- **WS 45 TT e WS 55 TT**: la trasmittanza con vetro 0,7 (1,90) risulta peggiore di quella con vetro 1,0 (1,80). Probabile inversione nei dati originali, riportati così come sono.
- **WS 73 TT AS**: isolamento acustico non dichiarato sul vecchio sito.
- **Scorrevoli da verificare**: confermare che SL 600 Evo Freddo, SL 600 TT Evo, SL 600 TT EvoZero, SL 1600 TT e SS 1300 TT siano ancora a catalogo.
- **SL 600 TT Evo, SL 600 TT EvoZero, SL 1600 TT**: il vecchio sito dà due trasmittanze diverse con lo stesso vetro (per esempio 1,90 e 1,80 con Ug = 1,0). Manca l'indicazione di cosa le distingue; riportate entrambe.
- **Scorrevoli, immagini**: una sola per serie (lo spaccato); nessuna sezione quotata sul vecchio sito.
- **Persiane**: nove tipi, con testi riscritti. Solo la Persiana Scudo ha scheda tecnica e classe antieffrazione (RC3/RC4, da confermare con il certificato). Verificare che tutti i tipi siano ancora realizzati.
- **Persiana rustica con telaio**: i due disegni di fissaggio sono descritti come «con cardini» e «con staffa» in base all'ordine sul vecchio sito (fig. 1 e fig. 2); da confermare.

## Porte d'ingresso Ponzio 100 e serramenti in acciaio

Pagine nuove `/infissi/porte-ingresso-alluminio/` e `/ferro/serramenti-acciaio/`, ricavate dalle schede «Ponzio 100» e «Ferro» del vecchio sito.

- **Offerta attuale**: confermare che l'azienda propone ancora le porte Ponzio 100 (BS, GL, LX) e tutti i 16 sistemi Secco Sistemi elencati, comprese facciate (4F 1, 4F 2, HT Infinities) e tagliafuoco (EBE AF, SA AF, 4F AF). Togliere quelli che non tratta.
- **Diritti sulle immagini**: le tavole Ponzio 100 e le 16 foto di dettaglio Secco Sistemi sono materiale di catalogo dei produttori. Per Secco Sistemi serve un'autorizzazione a parte.
- **Foto di copertina**: nessuna delle due pagine ha una foto di un lavoro proprio. La pagina porte usa la vetrata d'ingresso, la pagina acciaio la parete vetrata con telaio nero, entrambe già nel portfolio. Servono foto di una porta d'ingresso in alluminio e di un serramento in acciaio realizzati dall'azienda.
- **Lavori collegati**: le due pagine non mostrano «Lavori già fatti» perché non sappiamo quali realizzazioni usano questi sistemi. Indicare quali collegare.
- **Ponzio 100, dati**: trasmittanze (1,0 e 0,49 W/m²K) e classe RC3 sono trascritte dalle tavole di catalogo del 2018, da verificare. Per la serie GL il catalogo non dichiara una trasmittanza.
- **Ponzio 100, accessori e maniglioni**: sul vecchio sito le due sezioni erano vuote; non riportate.
- **4F 2, norma**: il vecchio sito cita «EN 1383», probabile refuso per EN 13830. Norma non riportata.
- **Testi**: descrizioni riscritte a partire dai dati del catalogo; le voci tecniche (misure, classi, norme) sono quelle del produttore.
