// Holidays. To add one: add an entry here (its look, its ready-made cards, its words) and, if needed, a tune in sound.js.
export const LANGS={en:'EN',kk:'ҚАЗ',de:'DE',es:'ES',fr:'FR',pl:'PL'};
const by=s=>{const v=s.split(' | ');return Object.fromEntries(Object.keys(LANGS).map((l,i)=>[l,v[i]]))};

export const HOLIDAYS={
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
    {place:'rome',sky:'gold',ground:'sand',fall:'confetti',hat:'jester',robe:'gold',motif:'stripe',held:'goblet',glove:'red',beard:'ginger',left:'gifts',right:'hare',border:'checks',page:'wine',panel:'bordeaux',disc:'star',stone:'sand',roof:'clay',ribbon:'gold',font:'gotisch'}]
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
    {mascot:'santa',hat:'horns',robe:'crimson',motif:'plain',beard:'raven',skin:'pale',eye:'red',glove:'black',held:'torch',sky:'inferno',place:'volcano',ground:'ash',fall:'embers',disc:'blood',flyer:'dragon',border:'checks',page:'wine',panel:'raven',left:'cauldron',right:'cauldron',stone:'brick',roof:'coal',glow:'blood',ribbon:'scarlet'}]
}};

/* ---- interface words ---- */
const ui={
open:'Open the gates! | Қақпаны аш! | Öffnet das Tor! | ¡Abrid las puertas! | Ouvrez les portes ! | Otwórzcie bramę!',
make:'Make your own | Өзің жаса | Selbst gestalten | Crea la tuya | Créer la vôtre | Stwórz własną',
done:'Done | Дайын | Fertig | Listo | Terminé | Gotowe',random:'Surprise me | Кездейсоқ | Zufall | Sorpréndeme | Au hasard | Losuj',send:'Send | Жіберу | Senden | Enviar | Envoyer | Wyślij',
language:'Language | Тіл | Sprache | Idioma | Langue | Język',holiday:'Holiday | Мереке | Fest | Fiesta | Fête | Święto',workshop:'Card workshop | Ашықхат шеберханасы | Kartenwerkstatt | Taller de postales | Atelier de cartes | Pracownia kartek',
ready:'Ready-made | Дайын үлгі | Vorlagen | Plantillas | Modèles | Szablony',words:'Words | Мәтін | Text | Texto | Texte | Tekst',scene:'Background | Фон | Hintergrund | Fondo | Décor | Tło',who:'Hero | Кейіпкер | Figur | Personaje | Héros | Bohater',castle:'Castle | Қамал | Burg | Castillo | Château | Zamek',friends:'Friends | Достар | Freunde | Amigos | Amis | Przyjaciele',frame:'Frame | Жиек | Rahmen | Marco | Cadre | Ramka',
mine:'My card | Менің ашықхатым | Meine Karte | Mi postal | Ma carte | Moja kartka',
t:'Heading | Тақырып | Überschrift | Título | Titre | Nagłówek',m:'Your greeting | Құттықтауыңыз | Dein Gruß | Tu felicitación | Votre message | Twoje życzenia',w:'Words on the ribbon | Лентадағы сөз | Text auf dem Band | Texto de la cinta | Texte du ruban | Napis na wstędze',
place:'Place | Орын | Ort | Lugar | Lieu | Miejsce',sky:'Sky | Аспан | Himmel | Cielo | Ciel | Niebo',ground:'Land | Жер | Land | Tierra | Sol | Ziemia',fall:'In the air | Ауада | In der Luft | En el aire | Dans l’air | W powietrzu',flyer:'Across the sky | Аспанда ұшқан | Am Himmel | Por el cielo | Dans le ciel | Na niebie',fw:'Fireworks | Отшашу | Feuerwerk | Fuegos artificiales | Feux d’artifice | Fajerwerki',
disc:'Behind the hero | Кейіпкер артында | Hinter der Figur | Tras el personaje | Derrière le héros | Za bohaterem',stone:'Walls | Қабырға | Mauern | Muros | Murs | Mury',roof:'Roofs | Шатыр | Dächer | Tejados | Toits | Dachy',glow:'Light in the gate | Қақпа жарығы | Licht im Tor | Luz de la puerta | Lumière du portail | Światło w bramie',cloth:'Banners | Тулар | Banner | Estandartes | Bannières | Chorągwie',
mascot:'Who greets | Кім құттықтайды | Wer grüßt | Quién saluda | Qui salue | Kto pozdrawia',hat:'Hat | Бас киім | Hut | Sombrero | Chapeau | Nakrycie głowy',robe:'Robe | Шапан | Gewand | Túnica | Robe | Szata',motif:'Robe pattern | Шапан өрнегі | Gewandmuster | Dibujo de la túnica | Motif de la robe | Wzór szaty',glove:'Mittens | Қолғап | Handschuhe | Manoplas | Moufles | Rękawice',held:'In the hand | Қолында | In der Hand | En la mano | Dans la main | W ręku',beard:'Beard | Сақал | Bart | Barba | Barbe | Broda',skin:'Skin | Тері | Haut | Piel | Peau | Skóra',eye:'Eyes | Көз | Augen | Ojos | Yeux | Oczy',
left:'On the left | Сол жақта | Links | A la izquierda | À gauche | Po lewej',right:'On the right | Оң жақта | Rechts | A la derecha | À droite | Po prawej',border:'Margin pattern | Жиек өрнегі | Randmuster | Dibujo del marco | Motif du cadre | Wzór ramki',page:'Margin colour | Жиек түсі | Randfarbe | Color del marco | Couleur du cadre | Kolor ramki',panel:'Heading colour | Тақырып түсі | Kopffarbe | Color del título | Couleur du titre | Kolor nagłówka',ribbon:'Ribbon | Лента | Band | Cinta | Ruban | Wstęga',font:'Lettering | Қаріп | Schrift | Letra | Écriture | Pismo',
postcard:'Send a postcard | Ашықхат жіберу | Postkarte senden | Enviar una postal | Envoyer une carte | Wyślij pocztówkę',picture:'Send the picture | Суретті жіберу | Bild senden | Enviar la imagen | Envoyer l’image | Wyślij obrazek',save:'Save the picture | Суретті сақтау | Bild speichern | Guardar la imagen | Enregistrer l’image | Zapisz obrazek',close:'Close | Жабу | Schließen | Cerrar | Fermer | Zamknij',
paste:'Choose a messenger: the picture will be copied. Open a chat and press | Мессенджерді таңдаңыз: сурет көшіріледі. Чатты ашып, басыңыз: | Messenger wählen: Das Bild wird kopiert. Chat öffnen und einfügen mit | Elige un mensajero: la imagen se copiará. Abre un chat y pulsa | Choisissez une messagerie : l’image sera copiée. Ouvrez une discussion et faites | Wybierz komunikator: obrazek zostanie skopiowany. Otwórz czat i naciśnij',
copied:'Picture copied! Now press | Сурет көшірілді! Енді басыңыз: | Bild kopiert! Einfügen mit | ¡Imagen copiada! Ahora pulsa | Image copiée ! Faites maintenant | Obrazek skopiowany! Teraz naciśnij',
link:'Copy a link to the living card | Жанды ашықхат сілтемесін көшіру | Link zur lebendigen Karte kopieren | Copiar enlace a la postal animada | Copier le lien de la carte animée | Kopiuj link do żywej kartki',linked:'Link copied! | Сілтеме көшірілді! | Link kopiert! | ¡Enlace copiado! | Lien copié ! | Link skopiowany!',
painting:'Painting the card… | Ашықхат салынуда… | Karte wird gemalt … | Pintando la postal… | La carte se dessine… | Kartka się maluje…',failed:'The picture could not be made. Send a link instead. | Сурет жасалмады. Сілтемені жіберіңіз. | Das Bild konnte nicht erstellt werden. Sende stattdessen den Link. | No se pudo crear la imagen. Envía el enlace. | L’image n’a pas pu être créée. Envoyez plutôt le lien. | Nie udało się utworzyć obrazka. Wyślij link.'};
const table=Object.fromEntries(Object.entries(ui).map(([k,v])=>[k,by(v)]));
export const word=(k,l)=>table[k][l];

/* ---- a card: holiday, language, one id per category, and any words the sender changed (t, m, w) ---- */
export const preset=(h,l)=>({h,l,...HOLIDAYS[h].base,...HOLIDAYS[h].langs[l]});
export const templates=(h,l)=>[...Object.keys(LANGS).map(k=>({...preset(h,k),l})),...HOLIDAYS[h].more.map(x=>({h,l,...HOLIDAYS[h].base,...x}))];
export const LIMIT={t:28,m:180,w:32};
const given={t:'title',m:'text',w:'wish'};
export const say=(S,k)=>S[k]??HOLIDAYS[S.h][given[k]][S.l];
