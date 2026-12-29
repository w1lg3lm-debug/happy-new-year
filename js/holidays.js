// Holidays. To add one: add an entry here (its look, its ready-made cards, its words) and, if needed, a tune in sound.js.
export const LANGS={en:'EN',kk:'ҚАЗ',de:'DE',es:'ES',fr:'FR',pl:'PL'};
const by=s=>{const v=s.split(' | ');return Object.fromEntries(Object.keys(LANGS).map((l,i)=>[l,v[i]]))};

// The ready-made holidays below are kept, and their old links still open, but the page does not offer them: everyone builds a card from scratch.
// Turn this on to bring back the holiday buttons and the tab of ready-made cards.
export const OFFER=false;
export const HOLIDAYS={
own:{ // whatever you like: the plain start of every new card
  link:'my',icon:'dragon',tune:'feast',voice:false,
  name:by('My own | Өзімдікі | Eigene | La mía | La mienne | Własna'),
  title:by('My Celebration | Менің мерекем | Mein Fest | Mi fiesta | Ma fête | Moje święto'),
  text:by('Gather round, good folk, and make merry! | Жиналыңдар, ағайын, той тойлайық! | Kommt herbei, ihr guten Leute, und feiert mit! | ¡Acercaos, buena gente, y celebrad! | Approchez, bonnes gens, et faites la fête ! | Chodźcie, dobrzy ludzie, świętujmy razem!'),
  wish:by('Hooray! | Алақай! | Hurra! | ¡Viva! | Hourra ! | Hurra!'),
  call:by('Open the gates | Қақпаны ашу | Tor öffnen | Abrir las puertas | Ouvrir les portes | Otwórz bramę'),
  again:by('Once more! | Тағы бір рет! | Noch einmal! | ¡Otra vez! | Encore une fois ! | Jeszcze raz!'),
  base:{place:'en',sky:'dawn',ground:'meadow',fall:'confetti',flyer:'none',fw:'royal',disc:'star',stone:'granite',roof:'classic',glow:'amber',cloth:'gules',mascot:'dragon',body:'round',hat:'none',robe:'purple',motif:'star',glove:'cream',held:'balloon',beard:'chestnut',skin:'rosy',eye:'yellow',left:'none',right:'none',border:'berries',page:'royal',panel:'violet',ribbon:'parchment',font:'gotisch',z:'butterfly,300,260,60,0;jester,340,700,75,0;bunny,660,704,65,1'},
  langs:{en:{},kk:{font:'kurale'},de:{},es:{},fr:{},pl:{}},more:[]
},
ny:{ // New Year
  link:'',icon:'santa',tune:'fanfare',voice:true,
  name:by('New Year | Жаңа жыл | Neujahr | Año Nuevo | Nouvel An | Nowy Rok'),
  title:by('Anno Domini MMXXVII | Anno Domini MMXXVII | Anno Domini MMXXVII | Anno Domini MMXXVII | Anno Domini MMXXVII | Anno Domini MMXXVII'),
  text:by('Hear ye! A merry 2027 to all good folk | Уа, халайық! 2027 жыл құтты болсын! | Hört, hört! Ein frohes 2027, ihr guten Leute | ¡Oíd, oíd! Un feliz 2027 a toda la buena gente | Oyez, oyez ! Joyeux 2027 à toutes les bonnes gens | Słuchajcie, dobrzy ludzie! Szczęśliwego 2027 roku!'),
  wish:by('Happy New Year! | Жаңа жылыңызбен! | Frohes neues Jahr! | ¡Feliz Año Nuevo! | Bonne Année ! | Szczęśliwego Nowego Roku!'),
  call:by('Summon Santa Claus | Аяз Атаны шақыру | Weihnachtsmann rufen | Llamar a Papá Noel | Appeler le Père Noël | Wezwij Świętego Mikołaja'),
  again:by('Summon him again! | Тағы бір рет! | Noch einmal! | ¡Otra vez! | Encore une fois ! | Jeszcze raz!'),
  base:{place:'en',sky:'dusk',ground:'snow',fall:'snow',flyer:'sleigh',fw:'royal',disc:'clock',stone:'granite',roof:'classic',glow:'amber',cloth:'gules',mascot:'santa',hat:'en',robe:'crimson',motif:'gems',glove:'green',held:'bell',beard:'snow',skin:'rosy',eye:'blue',left:'knight',right:'hare',border:'berries',page:'royal',panel:'scarlet',ribbon:'parchment',font:'fraktur'},
  langs:{en:{},
    kk:{place:'kk',sky:'lagoon',fw:'steppe',cloth:'turquoise',hat:'kk',robe:'azure',motif:'ramhorn',glove:'cream',held:'dombra',border:'horns',page:'teal',font:'kurale'},
    de:{place:'de',sky:'alpine',fw:'ember',cloth:'sable',hat:'de',robe:'loden',motif:'daisy',glove:'brick',held:'pretzel',border:'edelweiss',page:'pine',panel:'bordeaux'},
    es:{place:'es',sky:'sunset',fw:'sunny',cloth:'purple',hat:'es',robe:'purple',motif:'fruit',glove:'gold',held:'grapes',border:'tiles',page:'terracotta',panel:'violet',font:'gotisch'},
    fr:{place:'fr',sky:'lilac',fw:'tricolour',cloth:'france',hat:'fr',robe:'royal',motif:'lily',glove:'white',held:'champagne',border:'lilies',page:'parchment',panel:'azure',font:'gotisch'},
    pl:{place:'pl',sky:'frost',fw:'scarlet',cloth:'red',hat:'pl',robe:'cherry',motif:'folk',glove:'white',held:'crozier',border:'folk',page:'ink',font:'gotisch'}},
  more:[
    {place:'alps',sky:'aurora',ground:'ice',mascot:'snowman',hat:'tophat',held:'broom',robe:'white',motif:'flake',glove:'blue',left:'fir',right:'snowboy',border:'flakes',page:'sky',panel:'azure',ribbon:'snow',stone:'ivory',roof:'royal',cloth:'white',font:'gotisch'},
    {place:'forest',sky:'dawn',mascot:'bear',hat:'wreath',held:'gift',robe:'loden',motif:'heart',glove:'cream',left:'fox',right:'fir',border:'oak',page:'wine',panel:'forest',disc:'garland',ribbon:'mint',font:'gotisch'},
    {place:'japan',sky:'rosy',ground:'rose',fall:'petals',flyer:'dragon',hat:'wizard',robe:'rose',motif:'flake',held:'lantern',glove:'white',left:'cat',right:'fox',border:'hearts',page:'rose',panel:'magenta',disc:'rose',roof:'coal',ribbon:'rose',font:'gotisch'},
    {place:'rome',sky:'gold',ground:'sand',fall:'confetti',hat:'jester',robe:'gold',motif:'stripe',held:'goblet',glove:'red',beard:'ginger',left:'gifts',right:'hare',border:'checks',page:'wine',panel:'bordeaux',disc:'star',stone:'sand',roof:'clay',ribbon:'gold',font:'gotisch'},
    {place:'forest',sky:'midnight',mascot:'deer',eye:'brown',hat:'none',robe:'loden',motif:'flake',held:'lantern',glove:'red',left:'elf',right:'gifts',border:'flakes',page:'pine',panel:'scarlet',disc:'garland',font:'gotisch',z:'elf,346,702,58,0;elf,652,702,58,1;penguin,262,708,56,0;gingerbread,730,708,56,0;star,300,210,40,0;star,694,180,40,0'},
    {place:'alps',sky:'lagoon',ground:'ice',mascot:'elf',beard:'ginger',eye:'green',hat:'en',robe:'loden',held:'cane',glove:'red',motif:'gems',left:'fir',right:'snowboy',border:'checks',page:'wine',panel:'forest',disc:'star',font:'gotisch',z:'santa,344,702,60,0;penguin,650,702,58,0;penguin,694,708,48,1;lantern,300,210,48,0;lantern,694,170,44,0'}]
},
halloween:{
  link:'halloween',icon:'pumpkin',tune:'organ',voice:false,
  name:by('Halloween | Хэллоуин | Halloween | Halloween | Halloween | Halloween'),
  title:by('All Hallows’ Eve | Хэллоуин түні | Nacht der Geister | Noche de Brujas | Nuit des Esprits | Noc Duchów'),
  text:by('Beware! Spirits roam the castle tonight | Сақ болыңыз! Бүгін қамалда елестер кезіп жүр | Hütet euch! Heute spukt es in der Burg | ¡Cuidado! Esta noche rondan espíritus por el castillo | Prenez garde ! Les esprits rôdent au château ce soir | Strzeżcie się! Dziś po zamku krążą duchy'),
  wish:by('Happy Halloween! | Хэллоуин құтты болсын! | Frohes Halloween! | ¡Feliz Halloween! | Joyeux Halloween ! | Wesołego Halloween!'),
  call:by('Wake the spirits | Елестерді ояту | Geister wecken | Despertar a los espíritus | Réveiller les esprits | Obudź duchy'),
  again:by('Wake them again! | Тағы бір рет! | Noch einmal! | ¡Otra vez! | Encore une fois ! | Jeszcze raz!'),
  base:{place:'manor',sky:'witching',ground:'moor',fall:'leaves',flyer:'witch',fw:'spooky',disc:'moon',stone:'night',roof:'witch',glow:'poison',cloth:'spooky',mascot:'pumpkin',hat:'witch',robe:'night',motif:'pumpkin',glove:'orange',held:'lantern',beard:'raven',skin:'pale',eye:'red',left:'jackknight',right:'jacks',border:'pumpkins',page:'plum',panel:'rust',ribbon:'orange',font:'rocker'},
  langs:{en:{},
    kk:{place:'volcano',sky:'lagoon',ground:'autumn',mascot:'cat',eye:'yellow',hat:'none',robe:'azure',motif:'ramhorn',glove:'black',held:'dombra',disc:'blood',border:'bats',page:'teal',panel:'raven',left:'cauldron',right:'owl',font:'kurale'},
    de:{place:'forest',sky:'swamp',mascot:'witch',skin:'green',eye:'yellow',robe:'purple',motif:'star',glove:'black',held:'broom',flyer:'bats',disc:'web',border:'webs',page:'olive',panel:'raven',left:'cat',right:'cauldron',glow:'violet'},
    es:{place:'graves',sky:'inferno',ground:'autumn',mascot:'skeleton',eye:'yellow',hat:'es',robe:'cherry',motif:'fruit',glove:'cream',held:'rose',disc:'rose',border:'skulls',page:'orange',panel:'violet',left:'jackknight',right:'tomb',glow:'amber',stone:'bone',roof:'clay',cloth:'purple',fall:'petals'},
    fr:{place:'fr',sky:'midnight',ground:'ash',mascot:'ghost',hat:'fr',robe:'royal',motif:'lily',glove:'white',held:'goblet',flyer:'bats',border:'bats',page:'ink',panel:'azure',left:'cat',right:'spook',glow:'moon',ribbon:'night'},
    pl:{place:'graves',sky:'frost',mascot:'vampire',hat:'none',robe:'crimson',motif:'bat',glove:'black',held:'potion',disc:'blood',border:'webs',page:'wine',panel:'raven',flyer:'bats',left:'tomb',right:'cat',glow:'blood',ribbon:'scarlet'}},
  more:[
    {mascot:'pumpkin',hat:'lid',robe:'pumpkin',motif:'bat',glove:'green',held:'pail',sky:'sunset',ground:'autumn',place:'forest',disc:'jackclock',border:'oak',page:'terracotta',panel:'bordeaux',left:'fox',right:'owl',flyer:'none',stone:'sand',roof:'clay',ribbon:'parchment',glow:'amber'},
    {mascot:'skeleton',hat:'jester',robe:'night',motif:'bone',glove:'white',held:'skull',eye:'red',place:'graves',sky:'storm',ground:'ash',fall:'none',disc:'moon',border:'skulls',page:'slate',panel:'raven',left:'tomb',right:'tomb',ribbon:'night',stone:'granite',roof:'coal',glow:'moon'},
    {mascot:'ghost',hat:'none',robe:'white',motif:'star',glove:'violet',held:'star',sky:'rosy',ground:'rose',place:'manor',disc:'star',border:'stars',page:'rose',panel:'violet',left:'spook',right:'jacks',fall:'stars',flyer:'bats',ribbon:'rose',roof:'candy',stone:'rosy',glow:'rose'},
    {mascot:'santa',hat:'horns',robe:'crimson',motif:'plain',beard:'raven',skin:'pale',eye:'red',glove:'black',held:'torch',sky:'inferno',place:'volcano',ground:'ash',fall:'embers',disc:'blood',flyer:'dragon',border:'checks',page:'wine',panel:'raven',left:'cauldron',right:'cauldron',stone:'brick',roof:'coal',glow:'blood',ribbon:'scarlet'},
    {mascot:'dragon',eye:'yellow',hat:'none',robe:'purple',motif:'bone',glove:'black',held:'torch',place:'volcano',sky:'witching',disc:'web',border:'bats',page:'ink',panel:'violet',left:'cauldron',right:'witch',flyer:'dragon',glow:'violet',z:'spider,300,250,80,0;bat,690,190,70,0;spook,640,330,60,0;bones,330,690,75,0;bones,650,694,75,1;cat,250,708,60,0'}]
},
valentine:{ // St Valentine's Day
  link:'valentine',icon:'cupid',tune:'harp',voice:false,
  name:by('Valentine’s | Ғашықтар күні | Valentinstag | San Valentín | Saint-Valentin | Walentynki'),
  title:by('St Valentine’s Day | Ғашықтар күні | Valentinstag | San Valentín | La Saint-Valentin | Walentynki'),
  text:by('Two hearts, one castle: love lives here | Екі жүрек, бір қамал: махаббат осында мекендейді | Zwei Herzen, eine Burg: Hier wohnt die Liebe | Dos corazones, un castillo: aquí vive el amor | Deux cœurs, un château : ici vit l’amour | Dwa serca, jeden zamek: tu mieszka miłość'),
  wish:by('Happy Valentine’s Day! | Ғашықтар күні құтты болсын! | Alles Liebe! | ¡Feliz San Valentín! | Joyeuse Saint-Valentin ! | Szczęśliwych Walentynek!'),
  call:by('Call for love | Махаббатты шақыру | Die Liebe rufen | Llamar al amor | Appeler l’amour | Wezwij miłość'),
  again:by('Once more! | Тағы бір рет! | Noch einmal! | ¡Otra vez! | Encore une fois ! | Jeszcze raz!'),
  base:{place:'verona',sky:'rosy',ground:'rose',fall:'hearts',flyer:'doves',fw:'love',disc:'heart',stone:'rosy',roof:'candy',glow:'rose',cloth:'red',mascot:'cupid',hat:'none',robe:'rose',motif:'heart',glove:'white',held:'bow',beard:'gold',skin:'rosy',eye:'blue',left:'swan',right:'teddy',border:'roses',page:'wine',panel:'magenta',ribbon:'rose',font:'almendra',z:'cupid,300,240,62,0;balloon,690,250,60,0;king,352,700,62,0;lady,640,702,62,1'},
  langs:{en:{},
    kk:{place:'kk',sky:'lagoon',mascot:'cat',eye:'yellow',hat:'flowers',robe:'azure',motif:'ramhorn',glove:'cream',held:'dombra',disc:'moon',border:'horns',page:'teal',panel:'magenta',left:'roses',right:'fox',stone:'ivory',roof:'royal',font:'kurale',z:'butterfly,300,250,60,0;dove,690,220,60,1;bard,350,702,62,0;dancer,642,702,62,0'},
    de:{place:'de',sky:'dawn',ground:'meadow',mascot:'bear',eye:'brown',hat:'de',robe:'loden',motif:'heart',glove:'brick',held:'pretzel',disc:'rosering',border:'edelweiss',page:'pine',panel:'scarlet',left:'heart',right:'roses',stone:'granite',roof:'classic',ribbon:'scarlet',z:'balloon,295,250,58,0;butterfly,700,240,56,0;dancer,350,702,62,0;hedgehog,640,704,70,0'},
    es:{place:'es',sky:'sunset',ground:'sand',mascot:'queen',beard:'raven',eye:'brown',skin:'tan',hat:'flowers',robe:'cherry',motif:'rose',glove:'black',held:'rose',disc:'rose',border:'arrows',page:'terracotta',panel:'scarlet',fall:'petals',left:'roses',right:'dog',stone:'sand',roof:'clay',ribbon:'scarlet',font:'gotisch',z:'dove,300,220,60,0;heart,346,702,56,0;bard,640,702,62,1;hen,262,712,56,0'},
    fr:{place:'fr',sky:'lilac',mascot:'frog',eye:'amber',hat:'es',robe:'royal',motif:'lily',glove:'cream',held:'letter',border:'lilies',page:'rose',panel:'azure',cloth:'france',left:'swan',right:'frog',flyer:'balloon',font:'gotisch',z:'butterfly,310,240,56,0;fairy,690,240,60,0;lady,350,702,62,0;guard,642,702,62,0'},
    pl:{place:'pl',sky:'frost',mascot:'unicorn',eye:'violet',hat:'none',robe:'purple',motif:'folk',held:'bouquet',disc:'star',border:'folk',page:'plum',panel:'magenta',left:'teddy',right:'swan',fall:'stars',font:'gotisch',z:'fairy,300,240,60,0;star,692,210,50,0;king,350,702,62,0;lady,642,702,62,1'}},
  more:[
    {mascot:'queen',beard:'ginger',eye:'green',hat:'tiara',robe:'purple',motif:'crown',glove:'white',held:'goblet',place:'manor',sky:'midnight',disc:'heart',border:'hearts',page:'plum',panel:'violet',left:'guard',right:'king',flyer:'balloon',roof:'royal',stone:'ivory',z:'lantern,290,200,46,0;lantern,340,120,38,0;lantern,690,170,46,0;lantern,640,250,36,0;fairy,270,330,48,0'},
    {mascot:'bear',eye:'brown',hat:'hearts',robe:'cherry',motif:'heart',glove:'cream',held:'gift',place:'forest',sky:'dawn',ground:'meadow',disc:'rosering',border:'oak',page:'pine',panel:'forest',left:'heart',right:'heart',flyer:'none',stone:'moss',roof:'emerald',ribbon:'mint',z:'teddy,344,702,56,0;teddy,652,702,56,1;butterfly,300,260,52,0;butterfly,700,230,52,0;mouse,264,712,56,0'},
    {mascot:'unicorn',eye:'violet',hat:'flowers',robe:'white',motif:'star',glove:'violet',held:'star',place:'japan',sky:'aurora',disc:'moon',border:'stars',page:'sky',panel:'azure',left:'deer',right:'bunny',fall:'petals',flyer:'none',roof:'royal',stone:'ivory',ribbon:'snow',z:'star,290,170,44,0;star,700,220,36,0;star,340,300,30,0;fairy,660,330,52,0'},
    {mascot:'skeleton',eye:'red',hat:'flowers',robe:'crimson',motif:'rose',glove:'black',held:'rose',place:'graves',sky:'inferno',ground:'ash',disc:'blood',border:'skulls',page:'ink',panel:'bordeaux',left:'bones',right:'witch',flyer:'none',roof:'coal',stone:'night',glow:'blood',ribbon:'scarlet',font:'pirata',z:'heart,346,702,54,0;bat,300,220,60,0;bat,690,190,60,0;tomb,646,704,50,0'}]
}};

/* ---- interface words ---- */
const ui={
open:'Open the gates! | Қақпаны аш! | Öffnet das Tor! | ¡Abrid las puertas! | Ouvrez les portes ! | Otwórzcie bramę!',
make:'Make your own | Өзің жаса | Selbst gestalten | Crea la tuya | Créer la vôtre | Stwórz własną',
done:'Done | Дайын | Fertig | Listo | Terminé | Gotowe',random:'Surprise me | Кездейсоқ | Zufall | Sorpréndeme | Au hasard | Losuj',send:'Send | Жіберу | Senden | Enviar | Envoyer | Wyślij',
language:'Language | Тіл | Sprache | Idioma | Langue | Język',holiday:'Holiday | Мереке | Fest | Fiesta | Fête | Święto',workshop:'Card workshop | Ашықхат шеберханасы | Kartenwerkstatt | Taller de postales | Atelier de cartes | Pracownia kartek',
ready:'Ready-made | Дайын үлгі | Vorlagen | Plantillas | Modèles | Szablony',words:'Words | Мәтін | Text | Texto | Texte | Tekst',scene:'Background | Фон | Hintergrund | Fondo | Décor | Tło',who:'Hero | Кейіпкер | Figur | Personaje | Héros | Bohater',castle:'Castle | Қамал | Burg | Castillo | Château | Zamek',friends:'Friends | Достар | Freunde | Amigos | Amis | Przyjaciele',minis:'Sandbox | Ойын алаңы | Spielwiese | Juegos | Bac à sable | Piaskownica',minisHint:'Tap anyone to add them, again and again. Drag them around the picture. | Кейіпкерді басып қосыңыз, қанша керек болса. Суретте сүйреп жылжытыңыз. | Figuren antippen und beliebig oft hinzufügen. Im Bild lassen sie sich verschieben. | Toca un personaje para añadirlo, tantas veces como quieras. Arrástralo por la imagen. | Touchez un personnage pour l’ajouter, autant de fois que vous voulez. Faites-le glisser sur l’image. | Dotknij postaci, aby ją dodać, ile razy chcesz. Przeciągaj ją po obrazku.',
bigger:'Bigger | Үлкейту | Größer | Más grande | Plus grand | Większy',smaller:'Smaller | Кішірейту | Kleiner | Más pequeño | Plus petit | Mniejszy',turn:'Turn | Бұру | Drehen | Girar | Tourner | Obróć',twin:'Double | Көшіру | Verdoppeln | Duplicar | Dupliquer | Powiel',remove:'Remove | Алып тастау | Entfernen | Quitar | Retirer | Usuń',clear:'Clear all | Бәрін тазалау | Alle entfernen | Quitar todos | Tout retirer | Usuń wszystkie',
people:'People | Адамдар | Leute | Gente | Gens | Ludzie',beasts:'Animals | Жануарлар | Tiere | Animales | Animaux | Zwierzęta',air:'In the sky | Аспанда | Am Himmel | En el cielo | Dans le ciel | Na niebie',things:'Things | Заттар | Dinge | Cosas | Objets | Rzeczy',
frame:'Frame | Жиек | Rahmen | Marco | Cadre | Ramka',
mine:'My card | Менің ашықхатым | Meine Karte | Mi postal | Ma carte | Moja kartka',
t:'What is the holiday? | Қандай мереке? | Welches Fest ist es? | ¿Qué fiesta es? | Quelle est la fête ? | Jakie to święto?',sound:'Music and sounds | Музыка мен дыбыстар | Musik und Töne | Música y sonidos | Musique et sons | Muzyka i dźwięki',m:'Your greeting | Құттықтауыңыз | Dein Gruß | Tu felicitación | Votre message | Twoje życzenia',w:'Words on the ribbon | Лентадағы сөз | Text auf dem Band | Texto de la cinta | Texte du ruban | Napis na wstędze',
place:'Place | Орын | Ort | Lugar | Lieu | Miejsce',sky:'Sky | Аспан | Himmel | Cielo | Ciel | Niebo',ground:'Land | Жер | Land | Tierra | Sol | Ziemia',fall:'In the air | Ауада | In der Luft | En el aire | Dans l’air | W powietrzu',flyer:'Across the sky | Аспанда ұшқан | Am Himmel | Por el cielo | Dans le ciel | Na niebie',fw:'Fireworks | Отшашу | Feuerwerk | Fuegos artificiales | Feux d’artifice | Fajerwerki',
plan:'Castle shape | Қамал пішіні | Burgform | Forma del castillo | Forme du château | Kształt zamku',tower:'Tower tops | Мұнара төбелері | Turmspitzen | Remates de las torres | Toits des tours | Szczyty wież',wall:'Masonry | Қабырға қалауы | Mauerwerk | Tipo de muro | Matière des murs | Rodzaj muru',edge:'Battlements | Қабырға тістері | Zinnen | Almenas | Créneaux | Blanki',gate:'Gate | Қақпа | Tor | Puerta | Porte | Brama',crest:'Crest over the gate | Қақпа үстіндегі елтаңба | Wappen über dem Tor | Escudo sobre la puerta | Blason sur la porte | Herb nad bramą',trim:'Decorations | Безендіру | Schmuck | Adornos | Décorations | Ozdoby',flag:'On top of the towers | Мұнара ұшында | Auf den Türmen | En lo alto de las torres | Au sommet des tours | Na szczytach wież',disc:'Behind the hero | Кейіпкер артында | Hinter der Figur | Tras el personaje | Derrière le héros | Za bohaterem',stone:'Wall colour | Қабырға түсі | Mauerfarbe | Color de los muros | Couleur des murs | Kolor murów',roof:'Roof colour | Шатыр түсі | Dachfarbe | Color de los tejados | Couleur des toits | Kolor dachów',glow:'Light in the gate | Қақпа жарығы | Licht im Tor | Luz de la puerta | Lumière du portail | Światło w bramie',cloth:'Banner colours | Ту түстері | Bannerfarben | Color de los estandartes | Couleurs des bannières | Kolory chorągwi',
mascot:'Who greets | Кім құттықтайды | Wer grüßt | Quién saluda | Qui salue | Kto pozdrawia',body:'Body | Дене | Körper | Cuerpo | Corps | Ciało',hat:'Hat | Бас киім | Hut | Sombrero | Chapeau | Nakrycie głowy',robe:'Robe | Шапан | Gewand | Túnica | Robe | Szata',motif:'Robe pattern | Шапан өрнегі | Gewandmuster | Dibujo de la túnica | Motif de la robe | Wzór szaty',glove:'Mittens | Қолғап | Handschuhe | Manoplas | Moufles | Rękawice',held:'In the hand | Қолында | In der Hand | En la mano | Dans la main | W ręku',beard:'Hair | Шаш | Haare | Cabello | Cheveux | Włosy',skin:'Skin | Тері | Haut | Piel | Peau | Skóra',eye:'Eyes | Көз | Augen | Ojos | Yeux | Oczy',
left:'On the left | Сол жақта | Links | A la izquierda | À gauche | Po lewej',right:'On the right | Оң жақта | Rechts | A la derecha | À droite | Po prawej',border:'Margin pattern | Жиек өрнегі | Randmuster | Dibujo del marco | Motif du cadre | Wzór ramki',page:'Margin colour | Жиек түсі | Randfarbe | Color del marco | Couleur du cadre | Kolor ramki',panel:'Heading colour | Тақырып түсі | Kopffarbe | Color del título | Couleur du titre | Kolor nagłówka',ribbon:'Ribbon | Лента | Band | Cinta | Ruban | Wstęga',font:'Lettering | Қаріп | Schrift | Letra | Écriture | Pismo',
postcard:'Send a postcard | Ашықхат жіберу | Postkarte senden | Enviar una postal | Envoyer une carte | Wyślij pocztówkę',picture:'Send the picture | Суретті жіберу | Bild senden | Enviar la imagen | Envoyer l’image | Wyślij obrazek',save:'Save the picture | Суретті сақтау | Bild speichern | Guardar la imagen | Enregistrer l’image | Zapisz obrazek',close:'Close | Жабу | Schließen | Cerrar | Fermer | Zamknij',
paste:'Choose a messenger: the picture will be copied. Open a chat and press | Мессенджерді таңдаңыз: сурет көшіріледі. Чатты ашып, басыңыз: | Messenger wählen: Das Bild wird kopiert. Chat öffnen und einfügen mit | Elige un mensajero: la imagen se copiará. Abre un chat y pulsa | Choisissez une messagerie : l’image sera copiée. Ouvrez une discussion et faites | Wybierz komunikator: obrazek zostanie skopiowany. Otwórz czat i naciśnij',
copied:'Picture copied! Now press | Сурет көшірілді! Енді басыңыз: | Bild kopiert! Einfügen mit | ¡Imagen copiada! Ahora pulsa | Image copiée ! Faites maintenant | Obrazek skopiowany! Teraz naciśnij',
link:'Copy a link to the living card | Жанды ашықхат сілтемесін көшіру | Link zur lebendigen Karte kopieren | Copiar enlace a la postal animada | Copier le lien de la carte animée | Kopiuj link do żywej kartki',linked:'Link copied! | Сілтеме көшірілді! | Link kopiert! | ¡Enlace copiado! | Lien copié ! | Link skopiowany!',
painting:'Painting the card… | Ашықхат салынуда… | Karte wird gemalt … | Pintando la postal… | La carte se dessine… | Kartka się maluje…',failed:'The picture could not be made. Send a link instead. | Сурет жасалмады. Сілтемені жіберіңіз. | Das Bild konnte nicht erstellt werden. Sende stattdessen den Link. | No se pudo crear la imagen. Envía el enlace. | L’image n’a pas pu être créée. Envoyez plutôt le lien. | Nie udało się utworzyć obrazka. Wyślij link.'};
const table=Object.fromEntries(Object.entries(ui).map(([k,v])=>[k,by(v)]));
export const word=(k,l)=>table[k][l];

/* ---- a card: holiday, language, one id per category, and any words the sender changed (t, m, w) ---- */
// the castle and the clothes a card has unless it says otherwise
const PLAIN={body:'robe',plan:'classic',tower:'cone',wall:'ashlar',edge:'square',gate:'grille',crest:'star',trim:'ivy',flag:'tail'};
export const preset=(h,l)=>({h,l,...PLAIN,...HOLIDAYS[h].base,...HOLIDAYS[h].langs[l]});
export const templates=(h,l)=>[...Object.keys(LANGS).map(k=>({...preset(h,k),l})),...HOLIDAYS[h].more.map(x=>({h,l,...PLAIN,...HOLIDAYS[h].base,...x}))];
export const LIMIT={t:28,m:180,w:32};
const given={t:'title',m:'text',w:'wish'};
export const say=(S,k)=>S[k]??HOLIDAYS[S.h][given[k]][S.l];
