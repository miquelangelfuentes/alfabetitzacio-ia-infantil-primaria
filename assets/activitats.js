"use strict";

const itineraris = {
  inici: "I5 i cicle inicial",
  mitja: "Cicle mitjà i 5è",
};
const temes = {
  criteri: ["Criteri i verificació", "#175089"],
  disseny: ["Disseny i decisions", "#165a43"],
  equitat: ["Equitat i biaixos", "#8a4528"],
  dades: ["Dades i patrons", "#703b78"],
  escriptura: ["Creació i autoria", "#8e3655"],
};

const activitats = [
  {
    id: "INI-A01", tram: "inici", tema: "criteri", nom: "Detectius de la IA: persona o màquina?",
    autor: "Colleen Graham", inici: 5, fi: 13, durada: "30-40 min o dues sessions de 20 min", mode: "Sense pantalles",
    resum: "L’alumnat compara dues produccions sobre el mateix tema i descobreix per què les pistes necessiten una font que les confirmi.",
    objectiu: "Distingir una observació d’una hipòtesi sobre l’autoria i explicar com es pot comprovar l’origen d’un contingut.",
    materials: "Prepareu parelles de textos breus, dibuixos o endevinalles. Anoteu la procedència de cada element abans d’amagar-la. Tingueu a mà una pissarra o un paper gran.",
    passos: [
      "Obriu la sessió parlant de què fa un detectiu. Mostreu la primera parella de produccions sense revelar-ne l’origen.",
      "Demaneu que descriguin detalls observables. Enregistreu la hipòtesi i la pista en columnes diferents. Repetiu el procediment amb una altra parella.",
      "Reveleu la procedència amb la informació que heu preparat. Compareu els encerts i les sorpreses. Una pista estilística pot orientar la cerca, però la procedència s’ha de poder documentar.",
      "Tanqueu amb una explicació oral o dibuixada sobre què comprovarien abans de donar per bona una informació."
    ],
    evidencies: "L’alumnat descriu una observació concreta, explica que una hipòtesi pot fallar i proposa consultar qui signa o publica el contingut.",
    suport: "A I5, feu servir una parella de dibuixos i oferiu un torn per assenyalar una pista. A 1r i 2n, afegiu una columna per escriure la font.",
    marc: "Infantil: comunicació i descoberta. Primària: Llengua Catalana i Literatura. CD1 si es comprova la procedència de contingut digital.",
    material: ["Producció A / Producció B.", "Pista que hi observem / Hipòtesi sobre qui l’ha feta.", "Font que ho confirma / Què ens ha fet canviar d’idea?"]
  },
  {
    id: "INI-A02", tram: "inici", tema: "disseny", nom: "Taller de robots que ajuden",
    autor: "Colleen Graham", inici: 14, fi: 20, durada: "30-45 min o dues sessions de 20 min", mode: "Sense pantalles",
    resum: "L’alumnat dibuixa un robot amb un propòsit i decideix quines regles hauria de seguir.",
    objectiu: "Relacionar les decisions de disseny amb les necessitats de les persones i preveure què passa quan una regla és incompleta.",
    materials: "Prepareu paper, colors i exemples de màquines amb funcions diferents. Feu una fitxa amb espai per al dibuix, el propòsit i les regles.",
    passos: [
      "Observeu màquines conegudes i pregunteu qui va decidir què havien de fer. Diferencieu el robot físic d’un sistema d’IA, que també pot funcionar sense robot.",
      "Proposeu necessitats de l’aula, de casa o del barri. Trieu-ne una per fer-ne un model comú abans del treball individual.",
      "Demaneu a cada infant que dibuixi el robot i hi afegeixi regles sobre com ajuda i quan s’ha d’aturar. Feu una prova oral amb una situació inesperada.",
      "Compartiu els dissenys en parelles o en una galeria. Recolliu una regla que s’hagi modificat després d’escoltar un altre grup."
    ],
    evidencies: "El dibuix i l’explicació indiquen a qui ajuda la màquina, quina tasca fa i quan cal que hi intervingui una persona.",
    suport: "Oferiu pictogrames o un inici de frase com \"El nostre robot ajuda a...\". També es pot representar el funcionament amb gestos.",
    marc: "Infantil: descoberta i comunicació amb diferents llenguatges. Primària: Coneixement del Medi i Educació Artística. CD5 si es prova i s’ajusta la seqüència d’instruccions.",
    material: ["A qui ajuda el robot? Quina feina fa?", "Què ha de fer abans de començar?", "En quin cas s’ha d’aturar i avisar una persona?"]
  },
  {
    id: "INI-A03", tram: "inici", tema: "equitat", nom: "Pot ser just un robot?",
    autor: "Jennifer L. Freedman", inici: 21, fi: 27, durada: "45 min", mode: "Sense pantalles",
    resum: "La lectura compartida de Clink obre una conversa sobre les regles de les màquines, les necessitats diferents i l’empatia.",
    objectiu: "Explicar per què aplicar una regla idèntica pot tenir efectes diferents segons la situació de cada persona.",
    materials: "Feu servir un exemplar de Clink, de Kelly DiPucchio, o un relat propi amb un dilema equivalent. Prepareu un mural amb dues columnes.",
    passos: [
      "Recolliu exemples de tasques que una màquina pot fer. Llegiu el conte en veu alta i atureu-vos quan el personatge intenta ajudar o es queda al marge.",
      "Distingiu les emocions del personatge de ficció del funcionament d’una màquina. Poseu un exemple en què una regla general deixa algú sense ajuda.",
      "Completeu el mural amb allò que la màquina pot executar i allò que han de decidir les persones. En parelles, modifiqueu una regla per tenir en compte una necessitat concreta.",
      "Demaneu que comparteixin una conclusió amb el marc \"La màquina pot... Les persones han de decidir...\"."
    ],
    evidencies: "L’alumnat diferencia executar una regla de valorar si és adequada i pot justificar una excepció.",
    suport: "Feu pauses amb preguntes de resposta oral, gestual o amb imatges. Repetiu les regles abans de comparar els casos.",
    marc: "Infantil: pertinença a la diversitat del món i comunicació. Primària: Coneixement del Medi i treball de convivència.",
    material: ["Allò que pot fer la màquina / Decisions que prenen les persones.", "Situació en què la regla funciona / Situació en què cal canviar-la."]
  },
  {
    id: "INI-A04", tram: "inici", tema: "dades", nom: "El robot que recomana",
    autor: "Kim Vlasblom", inici: 28, fi: 34, durada: "45 min", mode: "Sense pantalles",
    resum: "Una simulació amb perfils ficticis mostra com les preferències influeixen en allò que recomana un sistema.",
    objectiu: "Relacionar dades de preferències amb una recomanació i argumentar quan s’accepta o es rebutja.",
    materials: "Prepareu targetes de perfils inventats i targetes d’opcions que comparteixin colors, animals o altres característiques.",
    passos: [
      "Presenteu dos perfils ficticis amb gustos diferents. Separeu les dades que coneix el robot de les dades que desconeix.",
      "Feu que un grup representi el robot i recomani una targeta que coincideixi amb les preferències de cada perfil. Alterneu qui demana, recomana i observa.",
      "Canvieu una preferència i observeu què passa amb el suggeriment. Proveu un cas amb dades incompletes o dues opcions igualment adequades.",
      "Compartiu exemples de recomanacions quotidianes. Demaneu que expliquin una decisió que podrien prendre després de rebre’n una."
    ],
    evidencies: "L’alumnat identifica la dada que ha condicionat la recomanació i justifica si la seguiria.",
    suport: "Feu servir símbols per representar les preferències i oferiu una parella de targetes per triar abans d’ampliar el nombre d’opcions.",
    marc: "Primària: Matemàtiques i Coneixement del Medi. CD4 si es treballa quina informació convé compartir amb els serveis digitals.",
    material: ["Perfil A: li agraden els animals marins i el color blau.", "Perfil B: li agraden els animals del bosc i el color verd.", "Opcions: conte sobre dofins, joc del bosc, llibre de dinosaures.", "Quina dada explica la recomanació? Què podria triar la persona?"]
  },
  {
    id: "INI-A05", tram: "inici", tema: "dades", nom: "Com s’entrena un robot amb exemples?",
    autor: "Kara McFarlin", inici: 35, fi: 41, durada: "45 min", mode: "Sense pantalles",
    resum: "L’alumnat crea objectes imaginaris i compara què pot fer el robot quan rep un nom, una descripció o un conjunt d’exemples.",
    objectiu: "Distingir etiquetes i característiques, i explicar per què la qualitat i la varietat dels exemples afecten el resultat.",
    materials: "Prepareu netejapipes, peces de construcció o dibuixos per fer objectes imaginaris. Reserveu-ne algun per a la prova final.",
    passos: [
      "Feu que l’alumnat construeixi els objectes, anomenats Zibbits al document original. Una persona farà de robot i seguirà les instruccions que rebi.",
      "Doneu només el nom d’un objecte. Quan sigui difícil identificar-lo, introduïu característiques com ara forma, color o nombre de parts.",
      "Mostreu diversos exemples d’una categoria i demaneu al robot que classifiqui un objecte nou. Compareu què passa si els exemples es diferencien poc entre si.",
      "Expliqueu que és una simulació. Un model aprèn patrons amb un procediment computacional, mentre que la persona de la simulació interpreta les instruccions."
    ],
    evidencies: "L’alumnat descriu l’objecte amb característiques observables i explica què ha permès classificar-lo.",
    suport: "Oferiu una graella de característiques amb dibuixos o permeteu classificar i explicar amb peces manipulables.",
    marc: "Infantil: descoberta de l’entorn. Primària: Matemàtiques i Coneixement del Medi. CD5 si es revisa i es prova la regla de classificació.",
    material: ["Etiqueta / Color / Forma / Nombre de parts.", "Exemples amb què treballa el robot.", "Objecte de prova / Classificació / Què convé canviar?"]
  },
  {
    id: "PRI-A01", tram: "mitja", tema: "criteri", nom: "Primers passos per entendre la IA",
    autor: "Mia Gutsell", inici: 42, fi: 46, durada: "30 min", mode: "Materials preparats o demostració",
    resum: "Una seqüència amb un dau, exemples quotidians i dues imatges introdueix els patrons, la predicció i la necessitat de contrastar.",
    objectiu: "Explicar que alguns sistemes generatius produeixen respostes a partir de patrons i identificar preguntes de verificació.",
    materials: "Prepareu un dau, una graella amb sis paraules i dues imatges de procedència documentada. El vídeo de l’original és opcional en aquesta adaptació.",
    passos: [
      "Associeu una paraula a cada cara del dau i feu tres tirades per formar una seqüència. Expliqueu el límit de l’analogia: un model de llenguatge té en compte el context i les seves probabilitats no són les d’un dau equilibrat.",
      "Recolliu usos quotidians de la IA. Distingiu exemples de generació de text o imatges d’altres usos de predicció o classificació.",
      "Compareu dues imatges i feu hipòtesis sobre l’origen. Reveleu-ne la font i comproveu si les pistes visuals eren suficients.",
      "Tanqueu amb un mural d’usos convenients i usos que requereixen supervisió. Feu que cada grup argumenti un cas."
    ],
    evidencies: "L’alumnat diferencia la fluïdesa o l’aparença d’una prova de fiabilitat i proposa una manera de verificar una afirmació.",
    suport: "Llegiu les cartes en veu alta. Faciliteu una taula amb \"Què observem?\", \"Què suposem?\" i \"Com ho comprovem?\".",
    marc: "Primària: Matemàtiques i Coneixement del Medi. CD1 quan es contrasta l’origen d’un contingut digital.",
    material: ["1: la / 2: pluja / 3: arriba / 4: al / 5: bosc / 6: avui.", "Què fa que el dau sigui diferent d’un model de llenguatge?", "Quina font ens permet saber d’on ve una imatge?"]
  },
  {
    id: "PRI-A02", tram: "mitja", tema: "equitat", nom: "El filtre de l’equitat",
    autor: "Kim Vlasblom", inici: 47, fi: 53, durada: "50 min", mode: "Sense pantalles",
    resum: "Dos equips entrenen i posen a prova un robot que classifica activitats del pati. Els resultats canvien quan es revisa el conjunt d’exemples.",
    objectiu: "Identificar un biaix en el conjunt d’exemples i explicar com es podria provar i millorar un sistema de classificació.",
    materials: "Prepareu targetes fictícies del pati, un conjunt inicial amb un patró esbiaixat i un de més variat. Reserveu targetes que no hagin aparegut a l’entrenament.",
    passos: [
      "Assigneu els papers d’equip que entrena i equip que prova. Doneu al primer un conjunt que només mostra nois fent esport i noies llegint.",
      "Demaneu que apliquin el patró del conjunt inicial a casos nous, com una noia que juga a futbol o un noi que llegeix. Anoteu quines decisions són inadequades.",
      "Reviseu amb el grup què faltava als exemples i afegiu-hi activitats i persones diverses. Mantingueu separats els exemples per entrenar i els casos que serveixen per tornar a provar.",
      "Compareu les dues rondes. Discutiu com influeixen les regles i la supervisió humana. Un conjunt més variat pot reduir alguns biaixos, però cal observar què continua fallant."
    ],
    evidencies: "L’alumnat aporta un cas de prova, explica quin biaix hi ha detectat i proposa com comprovar si el canvi ha servit.",
    suport: "Presenteu targetes amb icones i feu un primer cas amb tota la classe. Permeteu explicar el resultat per escrit o oralment.",
    marc: "Primària: Coneixement del Medi i Matemàtiques. CD5 per al disseny i la prova del classificador.",
    material: ["Conjunt A: exemples amb un patró limitat.", "Proves: una noia que juga a futbol i un noi que llegeix.", "Conjunt B: activitats i perfils diversos.", "Resultat abans / resultat després / limitació pendent."]
  },
  {
    id: "PRI-A03", tram: "mitja", tema: "criteri", nom: "Atureu-vos, comproveu i decidiu",
    autor: "Greta Sandler", inici: 54, fi: 62, durada: "60 min", mode: "Materials preparats o demostració",
    resum: "Una rutina de verificació ajuda a decidir si cal acceptar, revisar o descartar una resposta generada.",
    objectiu: "Contrastar afirmacions concretes amb fonts de confiança i justificar què es conserva o es corregeix.",
    materials: "Prepareu les mostres sobre el pop i l’os polar i fonts de consulta adequades a l’edat. A les mostres hi ha errors intencionats.",
    passos: [
      "Compareu una menjadora automàtica amb una persona que cuida un animal i pot adonar-se que té un problema.",
      "Modeleu la rutina amb l’exemple del pop. Atureu-vos a delimitar l’afirmació, comproveu-la en una font i decidiu què faríeu amb la resposta.",
      "Doneu l’exemple de l’os polar a grups petits. Demaneu-los que documentin una font i marquin les frases que coincideixen o discrepen.",
      "Feu que cada grup defensi la seva decisió. Com a sortida individual, proposeu un nou enunciat i demaneu quina font consultarien."
    ],
    evidencies: "L’alumnat identifica una afirmació verificable, cita una font pertinent i lliga la decisió al resultat de la comprovació.",
    suport: "Oferiu fonts triades pel docent i feu servir tres passos amb nom i símbol. La rutina es pot aplicar amb text llegit en veu alta.",
    marc: "Primària: Llengua Catalana i Literatura i Coneixement del Medi. CD1 per a la cerca, l’avaluació i la selecció de la informació.",
    material: ["Atureu-vos: \"Un pop té sis braços\" és una afirmació de prova amb un error intencionat.", "Comproveu: localitzeu una font zoològica o un llibre de coneixement del medi i anoteu què hi diu.", "Decidiu: accepteu, reviseu o descarteu la resposta, i expliqueu per què."]
  },
  {
    id: "PRI-A04", tram: "mitja", tema: "escriptura", nom: "Taller de relats: reviseu l’esborrany de la IA",
    autor: "Kim Vlasblom", inici: 63, fi: 68, durada: "45 min", mode: "Materials preparats o demostració",
    resum: "L’alumnat revisa un esborrany i hi introdueix canvis que milloren la coherència i l’expressió.",
    objectiu: "Justificar una revisió pròpia i explicar quina part del procés s’ha fet amb suport d’IA.",
    materials: "Prepareu mitjos fulls, un esborrany amb errors intencionats i una pauta d’edició. Si feu una demostració, feu servir l’eina vosaltres.",
    passos: [
      "En parelles, dibuixeu mig dibuix i intercanvieu-lo perquè algú altre el completi. Compartiu quins canvis hi ha aportat cada persona.",
      "Prepareu una indicació col·lectiva per generar un relat breu o repartiu un esborrany previ. En parelles, localitzeu un problema de coherència o un passatge amb vocabulari poc precís.",
      "Demaneu una revisió individual d’almenys tres frases clau. Acompanyeu-la amb una nota que expliqui què s’ha incorporat o canviat.",
      "Compartiu una parella de fragments abans i després. Tanqueu la sessió identificant el suport rebut i les decisions d’escriptura de l’alumnat."
    ],
    evidencies: "La versió final mostra canvis justificats i l’alumnat pot descriure amb precisió la contribució de l’eina.",
    suport: "Oferiu fragments breus o lectura en veu alta. Permeteu enregistrar oralment la justificació o dictar els canvis.",
    marc: "Primària: Llengua Catalana i Literatura. CD2 si el procés dona lloc a un contingut digital amb l’ús d’IA declarat.",
    material: ["Fragment de partida i fragment revisat.", "Quin problema s’ha resolt? Quin detall propi s’hi ha incorporat?", "Nota d’ús: origen de l’esborrany i canvis de l’alumnat."]
  },
  {
    id: "PRI-A05", tram: "mitja", tema: "disseny", nom: "Dissenyeu un assistent d’avís meteorològic",
    autor: "Eric Walters", inici: 69, fi: 78, durada: "Tres sessions de 45 min", mode: "Materials preparats o demostració",
    resum: "Els equips elaboren un prototip de paper que mostra quines dades, decisions i revisions caldrien per preparar un missatge.",
    objectiu: "Dissenyar i justificar un flux de dades, procés i resposta, i identificar quan s’ha de verificar un avís abans de compartir-lo.",
    materials: "Prepareu un cas meteorològic fictici, una plantilla de prototip i exemples d’avisos oficials per analitzar a classe.",
    passos: [
      "A la primera sessió, estudieu un fenomen proper, com ara calor intensa o pluja forta. Dibuixeu què entraria al sistema, quin tractament es faria i quin avís en sortiria.",
      "A la segona sessió, cada equip dissenya l’assistent i redacta un exemple d’avís fictici. Si es mostra una eina, feu que el docent la utilitzi amb dades inventades i que l’alumnat valori les versions.",
      "Feu un test amb un cas ambigu i un destinatari que necessita un format accessible. Marqueu al prototip el punt en què una persona ha de validar el contingut.",
      "A la tercera sessió, presenteu els prototips i recolliu preguntes dels altres grups. Identifiqueu el text de l’avís com a simulació d’aula i eviteu difondre’l com si fos oficial."
    ],
    evidencies: "El prototip mostra l’origen de les dades, el moment de la revisió humana i com es podria comunicar l’avís de manera accessible.",
    suport: "Repartiu rols dins l’equip i oferiu opcions per comunicar el prototip amb un diagrama, una explicació oral o un guió escrit.",
    marc: "Primària: Coneixement del Medi i Llengua Catalana i Literatura. CD5 per al disseny del prototip i CD1 si es contrasta el contingut amb fonts oficials.",
    material: ["Cas fictici / dades d’entrada / procés / missatge de sortida.", "Què ha de verificar una persona abans de publicar l’avís?", "Com es faria arribar el missatge a qui té dificultats per llegir-lo o sentir-lo?"]
  }
];
