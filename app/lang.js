// The language this app teaches: Catalan. Everything the engine (app.js) needs to know about it is here.
//
// The pronunciation guide is a list, GUIDE below, with every word of the course (central Catalan, as in Barcelona);
// rules step in for a word that is missing, but they only guess.
//   a and e that are not strong are uh, and o is oo; j, and g before e and i, is zh; x and ix are sh; ny is ny, ll is
//   ly, and ʸ marks them at the end of a word (any: ahnʸ). The r and t at the end of many words are silent.
//   The strong syllable is in capitals: bona tarda BAW-nuh TAHR-duh.
(function () {
  const lower = s => String(s).toLowerCase();
  const upper = s => String(s).toUpperCase();
  const GUIDE = {
    a: 'uh', acabo: 'uh-KAH-boo', "adéu": 'uh-DEHW', agafa: 'uh-GAH-fuh', agafar: 'uh-guh-FAH', agafo: 'uh-GAH-foo',
    agrada: 'uh-GRAH-duh', agradar: 'uh-gruh-DAH', agradat: 'uh-gruh-DAHT', agrair: 'uh-gruh-EE', ah: 'ah',
    ahir: 'uh-EE', aigua: 'AHY-gwuh', "així": 'uh-SHEE', "això": 'uh-SHAW', ajuda: 'uh-ZHOO-duh',
    ajudar: 'uh-zhoo-DAH', al: 'uhl', alguna: 'uhl-GOO-nuh', "allà": 'uh-LYAH', altra: 'AHL-truh',
    altre: 'AHL-truh', alvocat: 'uhl-boo-KAHT', "al·lèrgic": 'uh-LEHR-zheek', "al·lèrgica": 'uh-LEHR-zhee-kuh',
    amb: 'uhm', "ambulància": 'uhm-boo-LAHN-see-uh', americana: 'uh-muh-ree-KAH-nuh', "americà": 'uh-muh-ree-KAH',
    amic: 'uh-MEEK', amics: 'uh-MEEKS', amiga: 'uh-MEE-guh', "amén": 'uh-MEHN', anada: 'uh-NAH-duh', anar: 'uh-NAH',
    "anar-se'n": 'uh-NAHR-suhn', anem: 'uh-NEHM', anglesa: 'uhn-GLEH-zuh', "anglès": 'uhn-GLEHS', antic: 'uhn-TEEK',
    antiga: 'uhn-TEE-guh', any: 'ahnʸ', anys: 'ahnʸs', aprendre: 'uh-PREHN-druh', aprenent: 'uh-pruh-NEHN',
    aquest: 'uh-KEHST', aquesta: 'uh-KEHS-tuh', "aquí": 'uh-KEE', ara: 'AH-ruh', arribar: 'uh-rree-BAH',
    assaig: 'uh-SAHCH', australiana: 'uhws-truh-lee-AH-nuh', "australià": 'uhws-truh-lee-AH',
    "autobús": 'uhw-too-BOOS', auxili: 'uhwk-SEE-lee', aviat: 'uh-bee-AHT', avis: 'AH-bees',
    avorrida: 'uh-boo-RREE-duh', avorrit: 'uh-boo-RREET', avui: 'uh-BOOY', baixa: 'BAH-shuh', baixo: 'BAH-shoo',
    ball: 'bahlʸ', balla: 'BAH-lyuh', banc: 'bahnk', barat: 'buh-RAHT', barcelona: 'buhr-suh-LOH-nuh',
    barra: 'BAH-rruh', bassa: 'BAH-suh', bateria: 'buh-tuh-REE-uh', ben: 'behn', beneeixi: 'buh-nuh-EH-shee',
    benvinguda: 'buhm-been-GOO-duh', benvingut: 'buhm-been-GOOT', bitllet: 'bee-LYEHT', bo: 'baw', bon: 'bohn',
    bona: 'BAW-nuh', bones: 'BAW-nuhs', bonic: 'boo-NEEK', bonica: 'boo-NEE-kuh', "boníssim": 'boo-NEE-seem',
    "boníssima": 'boo-NEE-see-muh', bossa: 'BOH-suh', brava: 'BRAH-buh', "bàrcino": 'BAHR-see-noo', "bé": 'beh',
    "bíblia": 'BEE-blee-uh', cacau: 'kuh-KOW', cada: 'KAH-duh', "cafè": 'kuh-FEH', "cafès": 'kuh-FEHS',
    cagar: 'kuh-GAH', caixer: 'kuh-SHEH', cal: 'kahl', calor: 'kuh-LOH', "camió": 'kuh-mee-OH', "camí": 'kuh-MEE',
    canadenc: 'kuh-nuh-DEHNK', canadenca: 'kuh-nuh-DEHN-kuh', cansada: 'kuhn-SAH-duh', cansat: 'kuhn-SAHT',
    canvi: 'KAHM-bee', "cançó": 'kuhn-SOH', cap: 'kahp', car: 'kahr', carn: 'kahrn', carrer: 'kuh-RREH',
    carrers: 'kuh-RREHS', cartera: 'kuhr-TEH-ruh', casa: 'KAH-zuh', casada: 'kuh-ZAH-duh', casat: 'kuh-ZAHT',
    cases: 'KAH-zuhs', castellers: 'kuhs-tuh-LYEHS', "castellà": 'kuhs-tuh-LYAH', catalana: 'kuh-tuh-LAH-nuh',
    catalans: 'kuh-tuh-LAHNS', catalunya: 'kuh-tuh-LOO-nyuh', "català": 'kuh-tuh-LAH', "caça": 'KAH-suh',
    cel: 'sehl', cent: 'sehn', centre: 'SEHN-truh', cervesa: 'suhr-BEH-zuh', cinc: 'seenk', cinema: 'see-NEH-muh',
    cinquanta: 'seen-KWAHN-tuh', ciutat: 'seew-TAHT', clar: 'klah', clau: 'klow', claus: 'klows', com: 'kohm',
    "començar": 'koo-muhn-SAH', comprar: 'koom-PRAH', compte: 'KOHM-tuh', condicionat: 'koon-dee-seew-NAHT',
    coneixes: 'koo-NEH-shuhs', content: 'koon-TEHN', contenta: 'koon-TEHN-tuh', contrasenya: 'koon-truh-SEH-nyuh',
    cop: 'kawp', copa: 'KOH-puh', cosa: 'KAW-zuh', costa: 'KAWS-tuh', cotxe: 'KOH-chuh', crec: 'krehk',
    crema: 'KREH-muh', creure: 'KREHW-ruh', croissant: 'kroo-SAHN', cuinar: 'kooy-NAH', culpa: 'KOOL-puh',
    "d'acord": 'duh-KAWRT', "d'aigua": 'DAHY-gwuh', "d'anar": 'duh-NAH', "d'anglès": 'duhn-GLEHS',
    "d'embarcament": 'duhm-buhr-kuh-MEHN', "d'hora": 'DAW-ruh', "d'on": 'dohn', darem: 'duh-REHM', de: 'duh',
    "debò": 'duh-BAW', declarar: 'duh-kluh-RAH', defensors: 'duh-fuhn-SOHS', deixar: 'duh-SHAH', del: 'duhl',
    dels: 'duhls', demanar: 'duh-muh-NAH', "demà": 'duh-MAH', descompte: 'duhs-KOHM-tuh', desperto: 'duhs-PEHR-too',
    "després": 'duhs-PREHS', deu: 'dehw', di: 'dee', dia: 'DEE-uh', dic: 'deek', "difícil": 'dee-FEE-seel',
    digui: 'DEE-gee', dijous: 'dee-ZHOHWS', dilluns: 'dee-LYOONS', dimarts: 'dee-MAHRTS', dimecres: 'dee-MEH-kruhs',
    dinar: 'dee-NAH', dines: 'DEE-nuhs', dino: 'DEE-noo', dir: 'dee', dissabte: 'dee-SAHP-tuh', diu: 'deew',
    diumenge: 'deew-MEHN-zhuh', diumenges: 'deew-MEHN-zhuhs', dius: 'deews', divendres: 'dee-BEHN-druhs',
    doble: 'DOH-bluh', dona: 'DAW-nuh', doncs: 'dohnks', dormir: 'door-MEE', dormit: 'door-MEET', dormo: 'DAWR-moo',
    dorms: 'dawrms', dos: 'dohs', dotze: 'DOH-dzuh', dreta: 'DREH-tuh', dues: 'DOO-uhs', dutxa: 'DOO-chuh',
    "déu": 'dehw', "dóna": 'DOH-nuh', efectiu: 'uh-fuhk-TEEW', el: 'uhl', ella: 'EH-lyuh', ells: 'ehlys',
    els: 'uhls', em: 'uhm', emportar: 'uhm-poor-TAH', emprovar: 'uhm-proo-BAH', en: 'uhn', encara: 'uhn-KAH-ruh',
    endarrera: 'uhn-duh-RREH-ruh', ens: 'uhns', ensenyar: 'uhn-suh-NYAH', entenc: 'uhn-TEHNK',
    entendre: 'uhn-TEHN-druh', entens: 'uhn-TEHNS', "entès": 'uhn-TEHS', "envia'm": 'uhm-BEE-uhm',
    equivocat: 'uh-kee-boo-KAHT', es: 'uhs', escocesa: 'uhs-koo-SEH-zuh', "escocès": 'uhs-koo-SEHS',
    esmorzar: 'uhs-moor-ZAH', esmorzo: 'uhs-MOHR-zoo', espero: 'uhs-PEH-roo', esquerra: 'uhs-KEH-rruh',
    "estació": 'uhs-tuh-see-OH', estat: 'uhs-TAHT', estats: 'uhs-TAHTS', estic: 'uhs-TEEK', estiu: 'uhs-TEEW',
    estudiant: 'uhs-too-dee-AHN', "està": 'uhs-TAH', "estàs": 'uhs-TAHS', et: 'uht', ets: 'ehts', euros: 'EHW-roos',
    exacte: 'uhg-ZAHK-tuh', fa: 'fah', faig: 'fahch', faltar: 'fuhl-TAH', "falç": 'fahls',
    "família": 'fuh-MEE-lee-uh', "farmàcia": 'fuhr-MAH-see-uh', "farà": 'fuh-RAH', "faràs": 'fuh-RAHS', fas: 'fahs',
    febre: 'FEH-bruh', feina: 'FAY-nuh', felicitats: 'fuh-lee-see-TAHTS', fem: 'fehm', fer: 'feh', fes: 'fehs',
    festa: 'FEHS-tuh', figues: 'FEE-guhs', fil: 'feel', fill: 'feelʸ', filla: 'FEE-lyuh', fills: 'feelys',
    final: 'fee-NAHL', fins: 'feens', flama: 'FLAH-muh', fred: 'freht', funciona: 'foon-see-OH-nuh',
    futbol: 'foot-BAWL', gana: 'GAH-nuh', ganes: 'GAH-nuhs', gas: 'gahs', gat: 'gaht', gegant: 'zhuh-GAHN',
    gent: 'zhehn', germana: 'zhuhr-MAH-nuh', germans: 'zhuhr-MAHNS', "germà": 'zhuhr-MAH', gira: 'ZHEE-ruh',
    girona: 'zhee-ROH-nuh', got: 'gawt', gran: 'grahn', greu: 'grehw', "gràcia": 'GRAH-see-uh',
    "gràcies": 'GRAH-see-uhs', gust: 'goost', ha: 'ah', "habitació": 'uh-bee-tuh-see-OH', haig: 'ahch', has: 'ahs',
    he: 'eh', hi: 'ee', hivern: 'ee-BEHRN', ho: 'oo', hola: 'AW-luh', hora: 'AW-ruh', hores: 'AW-ruhs', i: 'ee',
    "inclòs": 'een-KLAWS', "informació": 'een-foor-muh-see-OH', interessant: 'een-tuh-ruh-SAHN',
    irlandesa: 'eer-luhn-DEH-zuh', "irlandès": 'eer-luhn-DEHS', ja: 'zhah', jo: 'zhaw', joc: 'zhawk',
    jordi: 'ZHAWR-dee', "júpiter": 'ZHOO-pee-tuhr', "l'aeroport": 'luh-uh-roo-PAWRT', "l'aigua": 'LAHY-gwuh',
    "l'aire": 'LAHY-ruh', "l'ajudem": 'luh-zhoo-DEHM', "l'any": 'lahnʸ', "l'autobús": 'luhw-too-BOOS',
    "l'avi": 'LAH-bee', "l'enxaneta": 'luhn-shuh-NEH-tuh', "l'església": 'luhs-GLEH-zee-uh',
    "l'esmorzar": 'luhs-moor-ZAH', "l'esquerra": 'luhs-KEH-rruh', "l'estació": 'luhs-tuh-see-OH',
    "l'habitació": 'luh-bee-tuh-see-OH', "l'has": 'lahs', "l'hospital": 'loos-pee-TAHL', "l'hotel": 'loo-TEHL',
    "l'àvia": 'LAH-bee-uh', "l'últim": 'LOOL-teem', la: 'luh', lavabo: 'luh-BAH-boo', les: 'luhs', li: 'lee',
    llac: 'lyahk', llegeixes: 'lyuh-ZHEH-shuhs', llegeixo: 'lyuh-ZHEH-shoo', llegir: 'lyuh-ZHEE',
    llengua: 'LYEHN-gwuh', llet: 'lyeht', "llevar-se": 'lyuh-BAHR-suh', lleves: 'LYEH-buhs', llevo: 'LYEH-boo',
    llibertat: 'lyee-buhr-TAHT', llibre: 'LYEE-bruh', lliure: 'LYEEW-ruh', lluna: 'LYOO-nuh', lluny: 'lyoonʸ',
    "llàstima": 'LYAHS-tee-muh', londres: 'LOHN-druhs', "m'agrada": 'muh-GRAH-duh', "m'encanta": 'muhn-KAHN-tuh',
    "m'han": 'mahn', "m'he": 'meh', "m'ho": 'moo', mai: 'mahy', maig: 'mahch', major: 'muh-ZHOH', mal: 'mahl',
    malalt: 'muh-LAHL', malalta: 'muh-LAHL-tuh', maleta: 'muh-LEH-tuh', maletes: 'muh-LEH-tuhs', mall: 'mahlʸ',
    manca: 'MAHN-kuh', mapa: 'MAH-puh', mar: 'mahr', mare: 'MAH-ruh', marit: 'muh-REET', mart: 'mahrt',
    marxat: 'muhr-SHAHT', massa: 'MAH-suh', "matí": 'muh-TEE', "mató": 'muh-TOH', me: 'muh', "me'n": 'muhn',
    mel: 'mehl', menjador: 'muhn-zhuh-DOH', menjar: 'muhn-ZHAH', "menjaré": 'muhn-zhuh-REH', menjat: 'muhn-ZHAHT',
    menjo: 'MEHN-zhoo', "menú": 'muh-NOO', "meravellós": 'muh-ruh-buh-LYOHS', mercat: 'muhr-KAHT',
    merci: 'mehr-SEE', mercuri: 'muhr-KOO-ree', metge: 'MEH-juh', metro: 'MEH-troo', meu: 'mehw', meus: 'mehws',
    meva: 'MEH-buh', meves: 'MEH-buhs', mi: 'mee', mica: 'MEE-kuh', mig: 'meech', migdia: 'meed-DEE-uh',
    millor: 'mee-LYOH', millori: 'mee-LYOH-ree', milloris: 'mee-LYOH-rees', minuts: 'mee-NOOTS', mirant: 'mee-RAHN',
    mirem: 'mee-REHM', missa: 'MEE-suh', missatge: 'mee-SAH-juh', mitja: 'MEE-juh', mitjana: 'mee-JAH-nuh',
    mix: 'meesh', molt: 'mohl', moltes: 'MOHL-tuhs', molts: 'mohls', montserrat: 'moon-suh-RRAHT',
    moreneta: 'moo-ruh-NEH-tuh', muntanya: 'moon-TAH-nyuh', museu: 'moo-ZEHW', "més": 'mehs', "mòlt": 'mawl',
    "n'haig": 'nahch', nadal: 'nuh-DAHL', necessito: 'nuh-suh-SEE-too', negre: 'NEH-gruh', neva: 'NEH-buh',
    nit: 'neet', nits: 'neets', no: 'noh', noi: 'noy', noies: 'NAW-yuhs', nois: 'noys', "només": 'noo-MEHS',
    normalment: 'noor-muhl-MEHN', nou: 'nohw', nous: 'nohws', nucli: 'NOO-klee', "néixer": 'NEH-shuh',
    "número": 'NOO-muh-roo', "núvol": 'NOO-bool', o: 'oh', obert: 'oo-BEHRT', obren: 'OH-bruhn', obrir: 'oo-BREE',
    oficina: 'oo-fee-SEE-nuh', olives: 'oo-LEE-buhs', on: 'ohn', os: 'aws', ostra: 'AWS-truh', ostres: 'AWS-truhs',
    pa: 'pah', pagar: 'puh-GAH', panses: 'PAHN-suhs', panxa: 'PAHN-shuh', para: 'PAH-ruh', parada: 'puh-RAH-duh',
    paraigua: 'puh-RAHY-gwuh', pare: 'PAH-ruh', pares: 'PAH-ruhs', parla: 'PAHR-luh', parlar: 'puhr-LAH',
    parlarem: 'puhr-luh-REHM', parlem: 'puhr-LEHM', parlen: 'PAHR-luhn', parles: 'PAHR-luhs', parlo: 'PAHR-loo',
    partit: 'puhr-TEET', passa: 'PAH-suh', passaport: 'puh-suh-PAWRT', passar: 'puh-SAH', pastor: 'puhs-TOH',
    pau: 'pow', pel: 'puhl', pell: 'pehlʸ', "pel·lícula": 'puh-LEE-koo-luh', pena: 'PEH-nuh', penses: 'PEHN-suhs',
    per: 'puhr', perdoni: 'puhr-DOH-nee', perdre: 'PEHR-druh', perdut: 'puhr-DOOT', "perdó": 'puhr-DOH',
    perfecte: 'puhr-FEHK-tuh', "perquè": 'puhr-KEH', "però": 'puh-RAW', pesar: 'puh-ZAH', petit: 'puh-TEET',
    petita: 'puh-TEE-tuh', peu: 'pehw', pi: 'pee', platja: 'PLAH-juh', plau: 'plow', "plaça": 'PLAH-suh',
    ple: 'pleh', plena: 'PLEH-nuh', plou: 'plohw', ploure: 'PLOHW-ruh', "plourà": 'plohw-RAH', poc: 'pawk',
    policia: 'poo-lee-SEE-uh', port: 'pawrt', porta: 'PAWR-tuh', postres: 'POHS-truhs', pot: 'pawt', pots: 'pawts',
    potser: 'poot-SEH', prefereixo: 'pruh-fuh-REH-shoo', prego: 'PREH-goo', prenc: 'prehnk', prendre: 'PREHN-druh',
    "prendré": 'pruhn-DREH', preocupada: 'pruh-oo-koo-PAH-duh', preocupat: 'pruh-oo-koo-PAHT',
    preocupis: 'pruh-oo-KOO-pees', primavera: 'pree-muh-BEH-ruh', primer: 'pree-MEH', problema: 'proo-BLEH-muh',
    profit: 'proo-FEET', prop: 'prawp', propera: 'proo-PEH-ruh', puc: 'pook', "pèl": 'pehl', quan: 'kwahn',
    quant: 'kwahn', quants: 'kwahns', quaranta: 'kwuh-RAHN-tuh', quart: 'kwahrt', quarts: 'kwahrts',
    quatre: 'KWAH-truh', que: 'kuh', quedat: 'kuh-DAHT', quedem: 'kuh-DEHM', quedo: 'KEH-doo', qui: 'kee',
    quilo: 'KEE-loo', quin: 'keen', quina: 'KEE-nuh', "què": 'keh', "raó": 'rruh-OH',
    recomanes: 'rruh-koo-MAH-nuhs', recte: 'RREHK-tuh', regal: 'rruh-GAHL', repetir: 'rruh-puh-TEE', res: 'rrehs',
    reserva: 'rruh-ZEHR-buh', reservar: 'rruh-zuhr-BAH', restaurant: 'rruhs-tuhw-RAHN', restaurar: 'rruhs-tuhw-RAH',
    retard: 'rruh-TAHRT', rica: 'RREE-kuh', robat: 'rroo-BAHT', roig: 'rrawch', rosa: 'RRAW-zuh', rossa: 'RROH-suh',
    sagrada: 'suh-GRAH-duh', salut: 'suh-LOOT', sant: 'sahn', sap: 'sahp', sembla: 'SEHM-bluh', sempre: 'SEHM-pruh',
    sense: 'SEHN-suh', sentir: 'suhn-TEE', sento: 'SEHN-too', sents: 'sehns', senyor: 'suh-NYOH', ser: 'seh',
    "serà": 'suh-RAH', set: 'seht', setmana: 'suhm-MAH-nuh', setmanes: 'suhm-MAH-nuhs', seure: 'SEHW-ruh',
    si: 'see', sigui: 'SEE-gee', sis: 'sees', "situació": 'see-too-uh-see-OH', sobte: 'SOHP-tuh', soc: 'sohk',
    sol: 'sawl', solet: 'soo-LEHT', som: 'sohm', sopa: 'SOH-puh', sopar: 'soo-PAH', sopat: 'soo-PAHT',
    sopem: 'soo-PEHM', sopo: 'SOH-poo', sortim: 'soor-TEEM', sortir: 'soor-TEE', superba: 'soo-PEHR-buh',
    supermercat: 'soo-puhr-muhr-KAHT', surt: 'soort', surto: 'SOOR-too', "sàbat": 'SAH-buht',
    "sàpiga": 'SAH-pee-guh', "sé": 'seh', "sí": 'see', "són": 'sohn', "t'agrada": 'tuh-GRAH-duh',
    "t'escric": 'tuhs-KREEK', "t'ha": 'tah', tal: 'tahl', talla: 'TAH-lyuh', tallat: 'tuh-LYAHT',
    "també": 'tuhm-BEH', tampoc: 'tuhm-PAWK', tan: 'tahn', tancar: 'tuhn-KAH', tancat: 'tuhn-KAHT',
    tanquen: 'TAHN-kuhn', tant: 'tahn', tard: 'tahrt', tarda: 'TAHR-duh', tardor: 'tuhr-DOH',
    targeta: 'tuhr-ZHEH-tuh', tarragona: 'tuh-rruh-GOH-nuh', taula: 'TOW-luh', taxi: 'TAHK-see', temps: 'tehms',
    teniu: 'tuh-NEEW', tens: 'tehns', terra: 'TEH-rruh', terrassa: 'tuh-RRAH-suh', terrat: 'tuh-RRAHT', teu: 'tehw',
    teva: 'TEH-buh', tinc: 'teenk', tip: 'teep', tipa: 'TEE-puh', tiquet: 'tee-KEHT', "tió": 'tee-OH', tomb: 'tohm',
    "tomàquet": 'too-MAH-kuht', "tomàquets": 'too-MAH-kuhts', tornada: 'toor-NAH-duh', tornar: 'toor-NAH',
    "tornarà": 'toor-nuh-RAH', "tornaré": 'toor-nuh-REH', tornes: 'TOHR-nuhs', torno: 'TOHR-noo', tot: 'toht',
    tramuntana: 'truh-moon-TAH-nuh', treballar: 'truh-buh-LYAH', treballes: 'truh-BAH-lyuhs',
    treballo: 'truh-BAH-lyoo', tren: 'trehn', trens: 'trehns', trenta: 'TREHN-tuh', tres: 'trehs',
    triga: 'TREE-guh', triomfant: 'tree-oom-FAHN', trist: 'treest', trista: 'TREES-tuh', trobar: 'troo-BAH',
    trobo: 'TRAW-boo', trucar: 'troo-KAH', "trucaré": 'troo-kuh-REH', truco: 'TROO-koo', truqueu: 'troo-KEHW',
    tu: 'too', "té": 'teh', ufana: 'oo-FAH-nuh', un: 'oon', una: 'OO-nuh', units: 'oo-NEETS',
    universitat: 'oo-nee-buhr-see-TAHT', us: 'oos', va: 'bah', vacances: 'buh-KAHN-suhs', vaig: 'bahch',
    val: 'bahl', vale: 'BAH-luh', "valència": 'buh-LEHN-see-uh', vam: 'bahm', van: 'bahn', vas: 'bahs', ve: 'beh',
    vegades: 'buh-GAH-duhs', vegetariana: 'buh-zhuh-tuh-ree-AH-nuh', "vegetarià": 'buh-zhuh-tuh-ree-AH',
    veiem: 'buh-YEHM', vella: 'BEH-lyuh', venir: 'buh-NEE', vens: 'behns', vent: 'behn', venus: 'BEH-noos',
    veritat: 'buh-ree-TAHT', vermut: 'buhr-MOOT', veure: 'BEHW-ruh', veurem: 'buhw-REHM', vi: 'bee', via: 'BEE-uh',
    viatjar: 'byuh-JAH', vinc: 'beenk', "vindré": 'been-DREH', vine: 'BEE-nuh', "vine'm": 'BEE-nuhm',
    vinga: 'BEEN-guh', vinguda: 'been-GOO-duh', vingut: 'been-GOOT', vint: 'been', "vint-i-un": 'been-tee-OON',
    visc: 'beesk', visitar: 'bee-zee-TAH', vist: 'beest', viuen: 'BEEW-uhn', vius: 'beews', vol: 'bawl',
    voldria: 'bool-DREE-uh', vols: 'bawls', vuit: 'booyt', vull: 'boolʸ', whatsapp: 'WAHT-suhp', wifi: 'WEE-fee',
    xoc: 'shawk', xocolata: 'shoo-koo-LAH-tuh', zel: 'zehl', "és": 'ehs', "ós": 'ohs',
  };
  // A word that is not in the list: spelling to sound, the strong beat guessed.
  function guess(w) {
    const V = 'aeiouàèéíòóúïü';
    const s = w.replace(/l·l/g, 'l').replace(/ll/g, 'ly').replace(/ny/g, 'nʸ').replace(/qu(?=[eèéiíï])/g, 'k').replace(/gu(?=[eèéiíï])/g, '§').replace(/qu/g, 'kw')
      .replace(/t[jg](?=[aeiouàèéíòóú])/g, 'ʤ').replace(/tx/g, 'ʧ').replace(/([aeouàèéòóú])ix/g, '$1ʃ').replace(/([aeouàèéòóú])ig$/, '$1ʧ').replace(/ss/g, 'ş')
      .replace(new RegExp(`(?<=[${V}])s(?=[${V}])`, 'g'), 'z').replace(/ç|c(?=[eèéiíï])/g, 'ş').replace(/c/g, 'k').replace(/j|g(?=[eèéiíï])/g, 'ʒ').replace(/x/g, 'ʃ').replace(/v/g, 'b').replace(/h/g, '').replace(/r$/, '');
    const syl = s.match(new RegExp(`[^${V}]*[${V}](?:[^${V}]+$|[^${V}](?=[^${V}]))?`, 'g')) || [s];
    const marked = syl.findIndex(x => /[àèéíòóú]/.test(x));
    const strong = marked >= 0 ? marked : syl.length - (/([aeiou]s?|[ei]n)$/.test(w) && syl.length > 1 ? 2 : 1);
    return syl.map((x, i) => {
      const on = i === strong;
      const t = x.replace(new RegExp(`[${V}]`, 'g'), c => ({ a: on ? 'ah' : 'uh', e: on ? 'eh' : 'uh', o: on ? 'oh' : 'oo', i: 'ee', u: 'oo', 'à': 'ah', 'è': 'eh', 'é': 'eh', 'í': 'ee', 'ï': 'ee', 'ò': 'aw', 'ó': 'oh', 'ú': 'oo', 'ü': 'oo' })[c])
        .replace(/ʒ/g, 'zh').replace(/ʃ/g, 'sh').replace(/ʧ/g, 'ch').replace(/ʤ/g, 'j').replace(/ş/g, 's').replace(/§/g, 'g');
      return syl.length > 1 && on ? upper(t) : t;
    }).join('-');
  }
  function word(wd) {
    if (!/\p{L}/u.test(wd)) return wd;
    const w = lower(wd).replace(/’/g, "'");
    if (GUIDE[w]) return GUIDE[w];
    const m = w.match(/^([ldmtsn])'(.+)$/);
    if (m) return m[1] + (GUIDE[m[2]] || guess(m[2]));
    return w.replace(/'/g, '').split('-').filter(Boolean).map(p => GUIDE[p] || guess(p)).join('-');
  }
  const LET = 'A-Za-zÀ-ÖØ-öø-ÿ';
  const WORD = new RegExp(`[${LET}]+(?:[·'’-][${LET}]+)*`, 'g');

  const api = {
    code: 'ca',
    bcp47: 'ca-ES',
    name: 'Catalan',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Enric and Joana, until native
    // recordings replace them).
    speakers: { male: 'Marc', female: 'Laia' },
    testPhrase: 'hola, com estàs?',
    notLetters: new RegExp(`[^${LET}·'’-]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower,
    upper,
    // Speech recognition: compare without capitals or punctuation.
    speechNorm: s => lower(s).replace(/[\s.,!?…'’"“”«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-catalan-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` spell the sound of the card `it`.
    part(it, text) {
      const on = [...text].map(() => false);
      // each card says where its sound is in its own words: 'casa:3-4' (app/letters.js: mark)
      const m = (it.mark || []).find(k => k.startsWith(text + ':'));
      if (m) { const [a, b] = m.slice(text.length + 1).split('-').map(Number); for (let i = a; i < b; i++) on[i] = true; return on; }
      const low = lower(text);
      for (const s of it.spell || [lower(it.th)]) {
        let i = low.indexOf(s);
        while (i >= 0) { for (let k = i; k < i + s.length; k++) on[k] = true; i = low.indexOf(s, i + 1); }
      }
      return on;
    },

    // The Sounds tab: what the letters say, and how words are built.
    letters: {
      tab: 'Sounds',
      kinds: { vowel: 'sound', cons: 'sound', end: 'sound', spell: 'spelling' },
      intro: k => 'This is said like this:',
      ask: k => 'How do you say this?',
      which: k => 'Which letters spell this sound? Picture them.',
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} sounds, a few new ones each round`,
      spoken: false,
      today: 'Five minutes on Catalan sounds and spelling.',
    },

    // The pronunciation guide: English letters, one unit per word, the stressed syllable in capitals.
    romanize(text) {
      return String(text || '').replace(WORD, w => word(w)).replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself (l'aigua, vint-i-un and al·lèrgic are one word each).
    wordKey(text, from, to) {
      return text.slice(from, to).replace(api.notLetters, '').replace(/^[·'’-]+|[·'’-]+$/g, '');
    },
    // Syllables of a word: [{ ch, text, stressed }] (text in the guide).
    syllables(w) { return word(w).split('-').map((s, i, a) => ({ ch: a.length === 1 ? w : '', text: lower(s), stressed: a.length < 2 || s !== lower(s) })); },
    word,

    // Forms that change (estic cansat | estic cansada):
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
