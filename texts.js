// Testi delle fasi di astinenza. Fonte: doc "Astinenza e benefici: sigaretta e cannabis" (20/12/2026).
// Fasi per giorni di serie pulita: 1, 2-3, 4-7, 8-14, 15-30, 31-90, 91-365, 366+.
window.PHASES = [
  { max: 1, label: 'Giorno 1' },
  { max: 3, label: 'Giorni 2-3' },
  { max: 7, label: 'Giorni 4-7' },
  { max: 14, label: 'Giorni 8-14' },
  { max: 30, label: 'Giorni 15-30' },
  { max: 90, label: 'Mesi 1-3' },
  { max: 365, label: 'Mesi 3-12' },
  { max: Infinity, label: 'Oltre 1 anno' },
];

window.TEXTS = {
  nicotina: [
    {
      t: 'La nicotina ha un’emivita di circa 2 ore: ogni 2 ore nel sangue ne resta la metà, e la cotinina, il suo scarto, se ne va in circa 16 ore. I recettori se ne accorgono subito e dopo 1-2 ore bussano alla porta, insistenti come un PR in spiaggia a Ibiza. Buona notizia: una voglia dura al massimo 15 minuti. Resisti 15 minuti e quell’euro non finisce nelle tasche di {altro}, che sicuramente sta già facendo i conti.',
      b: 'dopo 20 minuti battito e pressione sono scesi. Dopo 12 ore il monossido di carbonio, lo stesso gas dei tubi di scappamento, è uscito dal sangue. L’emoglobina torna a trasportare ossigeno invece di fare la navetta gratuita a un gas tossico. Hai smesso di essere una Panda del ’94 al minimo.',
      s: 'OMS, NHS',
    },
    {
      t: 'Benvenuto nel picco: per quasi tutti l’astinenza è al massimo proprio adesso. I recettori in più non ricevono la loro dopamina e protestano con ansia, irritabilità, fame e testa nella nebbia. Se oggi {altro} ti sembra la persona più insopportabile del pianeta, è chimica, non amicizia. Ricorda però che anche tu, oggi, sei insopportabile: siete pari.',
      b: 'dopo 48 ore le terminazioni nervose di gusto e olfatto si risvegliano. Il cibo ha più sapore e il frigo ha iniziato a chiamarti per nome. Rispondi con una carota, se ci riesci.',
      s: 'NHS',
    },
    {
      t: 'Il peggio è passato, ma la prima settimana resta la più tosta. Rabbia e irritabilità toccano il massimo entro 7 giorni e poi scendono: se hai litigato con un semaforo, rientri nella media. Le voglie arrivano ancora, ma ognuna dura pochi minuti: cronometrale e guardale sgonfiarsi come un materassino a fine estate.',
      b: 'respiri meglio e hai più energia. Il sangue è libero dal monossido e i tessuti ricevono finalmente tutto l’ossigeno che spetta loro per contratto.',
      s: 'NHS',
    },
    {
      t: 'Le voglie si diradano. Il cervello ha capito che la nicotina non torna e sta licenziando i recettori in eccesso, senza nemmeno il preavviso. Irritabilità e umore basso possono durare 2-4 settimane, ma perdono forza ogni giorno. Restano i trigger: caffè, birra, fine pranzo. Sono abitudini, non bisogni, anche se si travestono molto bene.',
      b: 'da adesso fino alla dodicesima settimana migliorano circolazione e funzione polmonare. Le scale smettono di sembrare l’Everest e iniziano a sembrare solo scale.',
      s: 'OMS',
    },
    {
      t: 'L’astinenza cala per tutto il primo mese e l’umore basso dei primi giorni di solito sparisce entro 30 giorni. Una voglia improvvisa adesso è il cervello che fa il nostalgico, non il corpo che chiede. Ogni sizza non fumata vale 1 euro: a questo punto {altro} sta iniziando a preoccuparsi seriamente per le sue finanze.',
      b: 'con la circolazione migliore mani e piedi sono più caldi, quindi niente più scuse per i calzini di lana a luglio. Il fiato regge meglio sotto sforzo.',
      s: 'NCI, OMS',
    },
    {
      t: 'Tra 6 e 12 settimane i recettori nicotinici tornano ai livelli di un non fumatore, con tempi diversi da persona a persona. Tradotto: il tuo cervello è tornato di fabbrica, senza l’abbonamento premium alla nicotina. Qualche voglia lieve può riaffiorare anche tra mesi: è un ex che ti scrive alle due di notte. Non rispondere.',
      b: 'dopo 6 settimane si vedono benefici sulla salute mentale, con meno ansia e stress di quando fumavi. Sorpresa: la sizza non ti rilassava, spegneva solo l’astinenza che lei stessa aveva acceso. Il piromane che si fa pagare da pompiere.',
      s: 'NIDA, NHS',
    },
    {
      t: 'Sei ufficialmente un ex fumatore. Le ciglia dei bronchi, che il fumo teneva paralizzate, si rimettono al lavoro e spazzano via il catarro. Se all’inizio tossisci di più, sono i polmoni che fanno le pulizie di primavera dopo anni di festa in casa.',
      b: 'tra 1 e 9 mesi tosse e fiato corto diminuiscono. Puoi ridere a una battuta senza che finisca in un colpo di tosse, e con {altro} intorno è un vantaggio enorme.',
      s: 'OMS',
    },
    {
      t: 'Il lavoro duro è fatto. Da qui ogni anno senza fumo abbassa i rischi da solo, come un investimento che rende senza che tu debba fare niente. L’unico investimento di {altro} che rende, peraltro.',
      b: 'dopo 1 anno il rischio di malattia coronarica è metà di quello di un fumatore. Tra 5 e 15 anni il rischio di ictus scende a quello di un non fumatore. Dopo 10 anni il rischio di tumore al polmone è circa la metà. Dopo 15 anni il cuore è come quello di chi non ha mai fumato: praticamente un upgrade gratuito.',
      s: 'OMS',
    },
  ],
  cannabis: [
    {
      t: 'Oggi forse stai sorprendentemente bene e ti senti già un monaco tibetano. C’è un motivo: il THC si scioglie nei grassi, si parcheggia nel tessuto adiposo e viene rilasciato piano. In pratica i tuoi fianchi ti stanno ancora passando qualcosina di nascosto. L’astinenza vera arriva tra 24 e 48 ore: goditi la tregua e compra la camomilla, quella buona.',
      b: 'niente fumo di combustione nei polmoni. Uno spinello senza filtro porta fino a 4 volte il catrame di una sizza e 3-5 volte il monossido di carbonio. E 3 euro restano a te invece di finanziare le vacanze di {altro}.',
      s: 'NHS Lincolnshire',
    },
    {
      t: 'Eccola: irritabilità, ansia, sonno a pezzi, appetito in sciopero. Il sistema endocannabinoide si era abituato a farsi portare in braccio dal THC e ora deve tornare a camminare da solo, con le gambe un po’ molli. Se {altro} ti trova intrattabile, mostragli questa schermata: è biochimica, non carattere. Il carattere è un problema a parte.',
      b: 'dopo 2 giorni i recettori CB1 hanno già iniziato a risalire. In uno studio con la PET, dopo 48 ore la differenza con chi non fuma non era più significativa. Il cervello si ripara più in fretta di quanto tu riesca a trovare l’accendino.',
      s: 'D’Souza et al.',
    },
    {
      t: 'Sei nel cuore del picco, che di solito cade tra il giorno 2 e il 6. Arrivano i sogni vividi, a volte da film d’autore con sottotitoli in svedese: il sonno con i sogni, che il THC teneva compresso, si riprende lo spazio con gli interessi. Verso il giorno 7 il THC in circolo è calato abbastanza e i sintomi iniziano a mollare la presa.',
      b: 'in uno studio su ragazzi di 16-25 anni che hanno smesso, la memoria per le cose nuove è migliorata già nella prima settimana. Noi abbiamo qualche anno in più, ma la direzione è quella: presto ricorderai dove hai lasciato le chiavi, e anche perché eri entrato in cucina.',
      s: 'NIDA',
    },
    {
      t: 'I sintomi fisici calano, ma occhio: rabbia e umore basso possono comparire verso il giorno 7 e toccare il massimo dopo 2 settimane. Non è un passo indietro, è il colpo di coda dell’astinenza, quello che nei film arriva quando il cattivo sembrava morto. Se la miccia è corta, sfogala camminando, non su {altro}: ti serve vivo per pagarti i suoi debiti.',
      b: 'la parte più intensa dell’astinenza di solito dura circa 2 settimane, ed è quasi alle spalle.',
      s: 'Royal College of Psychiatrists',
    },
    {
      t: 'Per la maggior parte delle persone l’astinenza è finita. Il sonno può restare capriccioso ancora qualche settimana: è l’ultimo inquilino a liberare la stanza. L’appetito invece è tornato, e con gli interessi: chiudi la cambusa a chiave.',
      b: 'dopo circa 4 settimane i recettori CB1 dei fumatori quotidiani tornano a livelli normali. Il tuo cervello regola sonno, fame e umore con i suoi mezzi, senza stampelle e senza cartine.',
      s: 'Hirvonen et al.',
    },
    {
      t: 'Il corpo è pulito: il THC parcheggiato nei grassi è stato smaltito e il cervello ha ritrovato il suo equilibrio. Restano le abitudini: il divano, il dopocena, quell’amico che “ne rolla solo una”. Sono riflessi, non bisogni. E l’amico mente.',
      b: 'smettere aiuta a ridurre i sintomi di depressione e di psicosi. Tosse, catarro e fiato corto da fumo hanno perso la loro causa e stanno cercando lavoro altrove.',
      s: 'Royal College of Psychiatrists',
    },
    {
      t: 'Sei un ex. La ricerca sui benefici a lungo termine della cannabis è meno dettagliata di quella sul tabacco, quindi qui niente numeri inventati: non siamo un post motivazionale su Instagram. Quello che è certo: i polmoni non ricevono più catrame e monossido, e ogni giorno senza fumo è un giorno in cui guariscono.',
      b: 'testa più lucida, sonno naturale, polmoni senza combustione. E se la canna era quotidiana, circa 3 euro al giorno che non hai dovuto girare a {altro}.',
      s: '',
    },
    {
      t: 'Hai battuto la sfida. Se rollavi col tabacco, per polmoni e cuore valgono anche tutti i benefici a lungo termine del testo sulla sizza, compreso il rischio coronarico dimezzato dopo 1 anno. Due premi al prezzo di uno.',
      b: 'cervello, sonno e umore di nuovo tuoi. E un amico che ha assistito a tutto, sogni svedesi compresi, e non ha mai incassato i tuoi 3 euro.',
      s: 'OMS',
    },
  ],
};

window.MOTIVATION = [
  'Quei {n} giorni non te li cancella nessuno: li hai fatti, quindi li sai fare. Una sizza è un inciampo, non una caduta. Rialzati prima che gli altri finiscano di ridere.',
  'Hai confessato, e già questo ti mette sopra la media dei fumatori. Domani è giorno 1: il giorno più facile da battere.',
  'I recettori hanno vinto una battaglia, non la guerra. Tu hai il vantaggio: sai già com’è andata e cosa ti ha fregato.',
  'Ricaduta non vuol dire fallimento. Vuol dire che stai pagando la lezione: la cena ringrazia per il contributo.',
  'Chi smette ci prova in media più volte prima di farcela. Questa conta come allenamento. Costoso, ma allenamento.',
];
window.ZERO_LINE = [
  'Il contatore riparte da zero, niente sconti. I recettori ringraziano per la mancia.',
  'Si riparte da zero. Il conto invece no: quello va avanti.',
  'Serie azzerata. Il calendario si colora, e non del colore giusto.',
];
