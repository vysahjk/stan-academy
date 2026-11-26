/* =========================================================
   Données du quiz : questions, profils et générateurs rigolos
   La première réponse de chaque liste est la bonne
   (les réponses sont mélangées à l'affichage).
   Formats (champ `type`, facultatif) :
   - absent   : QCM classique à 4 réponses
   - "vf"     : vrai ou faux, la bonne réponse est dans `truth`
   - "emoji"  : rébus, les émojis à deviner sont dans `riddle`
   - "intrus" : trouver l'intrus (la première réponse est l'intrus)
   ========================================================= */

const QUESTION_TYPES = {
  vf: { label: "Vrai ou faux ?", emoji: "⚖️" },
  emoji: { label: "Rébus émoji", emoji: "🧩" },
  intrus: { label: "Trouve l'intrus", emoji: "🕵️" }
};

const QUESTION_POOL = [
  {
    cat: "Hits",
    emoji: "💥",
    q: "Quel groupe a fait exploser les charts en 2020 avec « Dynamite » ?",
    answers: ["BTS", "EXO", "SEVENTEEN", "BIGBANG"],
    fact: "C'était le premier titre de BTS entièrement en anglais, et il est entré directement n°1 du Billboard Hot 100."
  },
  {
    cat: "Groupes",
    emoji: "🖤",
    q: "Combien de membres compte BLACKPINK ?",
    answers: ["4", "5", "3", "7"],
    fact: "Jisoo, Jennie, Rosé et Lisa : quatre membres depuis leurs débuts en 2016."
  },
  {
    cat: "Fandoms",
    emoji: "💜",
    q: "Comment s'appelle le fandom officiel de BTS ?",
    answers: ["ARMY", "ONCE", "BLINK", "CARAT"],
    fact: "ARMY signifie « Adorable Representative M.C. for Youth ». Rien que ça."
  },
  {
    cat: "Lexique",
    emoji: "🍼",
    q: "Dans un groupe de K-pop, qui est le ou la « maknae » ?",
    answers: ["Le membre le plus jeune", "Le leader", "Le meilleur danseur", "Le manager"],
    fact: "Quand le maknae est doué en tout, on parle de « golden maknae » — un surnom célèbre de Jungkook (BTS)."
  },
  {
    cat: "Hits",
    emoji: "🐴",
    q: "Qui chante « Gangnam Style », le phénomène mondial de 2012 ?",
    answers: ["PSY", "G-Dragon", "Rain", "Zico"],
    fact: "Ce fut la toute première vidéo YouTube à dépasser le milliard de vues. La danse du cheval, c'est historique."
  },
  {
    cat: "Fandoms",
    emoji: "🍭",
    q: "Comment s'appellent les fans de TWICE ?",
    answers: ["ONCE", "STAY", "MY", "DIVE"],
    fact: "TWICE est né de l'émission de survie « Sixteen » diffusée en 2015 par JYP Entertainment."
  },
  {
    cat: "Agences",
    emoji: "🏢",
    q: "Quelle agence a fait débuter BLACKPINK ?",
    answers: ["YG Entertainment", "SM Entertainment", "JYP Entertainment", "Starship"],
    fact: "YG est aussi la maison historique de BIGBANG et de 2NE1."
  },
  {
    cat: "Hits",
    emoji: "🐰",
    q: "« Hype Boy » (2022) est un titre de quel groupe ?",
    answers: ["NewJeans", "LE SSERAFIM", "ITZY", "Kep1er"],
    fact: "NewJeans a débuté en 2022 et a tout de suite imposé son style rétro très « Y2K »."
  },
  {
    cat: "Fandoms",
    emoji: "🐺",
    q: "Quel est le nom du fandom de Stray Kids ?",
    answers: ["STAY", "MOA", "ATINY", "ENGENE"],
    fact: "STAY, parce que les fans « restent » avec les Stray Kids. Le groupe a débuté chez JYP en 2018."
  },
  {
    cat: "Groupes",
    emoji: "💎",
    q: "Quel groupe compte 13 membres répartis en trois unités (hip-hop, vocale, performance) ?",
    answers: ["SEVENTEEN", "NCT 127", "TREASURE", "Super Junior"],
    fact: "13 membres + 3 unités + 1 équipe = 17. Voilà d'où vient le nom SEVENTEEN !"
  },
  {
    cat: "Lexique",
    emoji: "📣",
    q: "Que veut dire « faire un comeback » en K-pop ?",
    answers: ["Sortir et promouvoir un nouveau projet", "Revenir après un scandale", "Quitter son agence", "Refaire ses débuts en solo"],
    fact: "En K-pop, même un groupe qui sort un album tous les six mois fait un « comeback » à chaque fois."
  },
  {
    cat: "Hits",
    emoji: "🦋",
    q: "Quel groupe a sorti « Next Level » en 2021 ?",
    answers: ["aespa", "ITZY", "Red Velvet", "(G)I-DLE"],
    fact: "aespa (SM Entertainment) a débuté fin 2020 avec « Black Mamba », avec un univers qui mêle membres réels et avatars virtuels."
  },
  {
    cat: "Lexique",
    emoji: "🤩",
    q: "Un fan crie « Daebak ! » pendant un concert. Ça veut dire…",
    answers: ["Génial / incroyable !", "J'ai faim !", "Encore une fois !", "Au secours !"],
    fact: "« 대박 » (daebak) s'utilise pour tout ce qui est impressionnant. Comme ta progression dans ce quiz, peut-être ?"
  },
  {
    cat: "Fandoms",
    emoji: "🌍",
    q: "Comment s'appelle le fandom d'EXO ?",
    answers: ["EXO-L", "EXO-FAN", "Planet EXO", "EXOtics"],
    fact: "Le L est la lettre entre le K et le M — un clin d'œil aux sous-unités EXO-K et EXO-M. Et L comme « Love »."
  },
  {
    cat: "Groupes",
    emoji: "👑",
    q: "Qui est le leader de BTS ?",
    answers: ["RM", "Jin", "Suga", "J-Hope"],
    fact: "RM s'est d'abord fait appeler « Rap Monster » avant de raccourcir son nom de scène."
  },
  {
    cat: "Hits",
    emoji: "🌊",
    q: "« Love Dive » (2022) est un tube de quel groupe ?",
    answers: ["IVE", "STAYC", "NMIXX", "fromis_9"],
    fact: "IVE (Starship Entertainment) a débuté en décembre 2021 avec « Eleven »."
  },
  {
    cat: "Groupes",
    emoji: "🙏",
    q: "Quel groupe a rendu célèbre la chanson « Sorry, Sorry » en 2009 ?",
    answers: ["Super Junior", "SHINee", "2PM", "BIGBANG"],
    fact: "Leur fandom s'appelle E.L.F., pour « Ever Lasting Friends »."
  },
  {
    cat: "Agences",
    emoji: "🍬",
    q: "À quelle agence appartient TWICE ?",
    answers: ["JYP Entertainment", "YG Entertainment", "SM Entertainment", "HYBE"],
    fact: "JYP a été fondée par le chanteur et producteur Park Jin-young, qui apparaît d'ailleurs dans certains clips de ses artistes."
  },
  {
    cat: "Groupes",
    emoji: "🐘",
    q: "De quel pays vient Lisa de BLACKPINK ?",
    answers: ["Thaïlande", "Japon", "Australie", "Chine"],
    fact: "Lisa est née en Thaïlande. Rosé, elle, est née en Nouvelle-Zélande et a grandi en Australie."
  },
  {
    cat: "Groupes",
    emoji: "🗓️",
    q: "En quelle année BTS a-t-il fait ses débuts ?",
    answers: ["2013", "2010", "2015", "2017"],
    fact: "Le 13 juin 2013, avec « No More Dream ». Chaque année, les ARMY fêtent cette date."
  },
  {
    cat: "Lexique",
    emoji: "🥺",
    q: "Qu'est-ce que l'« aegyo » ?",
    answers: ["Faire le mignon (voix, gestes, moues)", "Un pas de danse", "Une note aiguë", "Un fan club"],
    fact: "Cœurs avec les doigts, petite voix, joues gonflées : l'aegyo est une épreuve quasi obligatoire dans les émissions de variété."
  },
  {
    cat: "Lexique",
    emoji: "🔦",
    q: "En concert, à quoi sert un « lightstick » ?",
    answers: ["À soutenir son groupe avec une lumière officielle", "À éclairer la scène", "À appeler la sécurité", "À voter pour un prix"],
    fact: "Chaque groupe a le sien : celui de BTS s'appelle l'« ARMY Bomb ». En concert, ils peuvent même changer de couleur tous en même temps."
  },
  {
    cat: "Fandoms",
    emoji: "🩷",
    q: "Comment s'appellent les fans de BLACKPINK ?",
    answers: ["BLINK", "ONCE", "MIDZY", "NCTzen"],
    fact: "BLINK, c'est la contraction de « BLACK » et « PINK ». Simple et efficace."
  },
  {
    cat: "Fandoms",
    emoji: "💎",
    q: "Quel est le nom du fandom de SEVENTEEN ?",
    answers: ["CARAT", "STAY", "ARMY", "EXO-L"],
    fact: "Les couleurs officielles du groupe sont deux teintes Pantone : Rose Quartz et Serenity."
  },
  {
    cat: "Groupes",
    emoji: "7️⃣",
    q: "Combien de membres compte BTS ?",
    answers: ["7", "5", "9", "13"],
    fact: "RM, Jin, Suga, J-Hope, Jimin, V et Jungkook : le même line-up depuis leurs débuts en 2013."
  },
  {
    cat: "Groupes",
    emoji: "🐉",
    q: "G-Dragon est le leader de quel groupe légendaire ?",
    answers: ["BIGBANG", "SHINee", "2PM", "Super Junior"],
    fact: "BIGBANG a signé des tubes cultes comme « Fantastic Baby » (2012), toujours repris en soirée."
  },
  {
    cat: "Hits",
    emoji: "🎀",
    q: "Quel groupe a fait danser toute la Corée en 2009 avec « Gee » ?",
    answers: ["Girls' Generation", "Wonder Girls", "KARA", "2NE1"],
    fact: "Girls' Generation a débuté en 2007 avec neuf membres, un nombre impressionnant pour l'époque."
  },
  {
    cat: "Hits",
    emoji: "🪽",
    q: "« Antifragile » (2022) est un tube de quel groupe ?",
    answers: ["LE SSERAFIM", "IVE", "aespa", "NMIXX"],
    fact: "LE SSERAFIM est l'anagramme de « I'M FEARLESS ». Leur premier mini-album s'appelait d'ailleurs « FEARLESS »."
  },
  {
    cat: "Hits",
    emoji: "👨‍🍳",
    q: "Quel groupe cuisine sur scène dans « God's Menu » (2020) ?",
    answers: ["Stray Kids", "ATEEZ", "TXT", "ENHYPEN"],
    fact: "Le titre coréen joue sur les mots : il se lit à la fois « menu divin » et « nouveau menu »."
  },
  {
    cat: "Lexique",
    emoji: "😍",
    q: "Ton « bias », c'est…",
    answers: ["Ton membre préféré du groupe", "Ton album préféré", "Ta place de concert", "Ton pire ennemi du fandom"],
    fact: "Et le « bias wrecker », c'est le membre qui menace de prendre la place de ton bias. Dangereux."
  },
  {
    cat: "Lexique",
    emoji: "📹",
    q: "Qu'est-ce qu'une « fancam » ?",
    answers: ["Une vidéo centrée sur un seul membre pendant une performance", "Une webcam offerte aux fans", "Une caméra cachée dans un clip", "Un appel vidéo avec un idol"],
    fact: "Certaines fancams deviennent virales au point de relancer la carrière d'une chanson entière."
  },
  {
    cat: "Lexique",
    emoji: "💌",
    q: "Ton idol te lance « Saranghae ! ». Ça veut dire…",
    answers: ["Je t'aime !", "Bonne nuit !", "À table !", "Bravo !"],
    fact: "« 사랑해 » (saranghae) se dit souvent avec un cœur au-dessus de la tête, en formant un rond avec les bras."
  },
  {
    cat: "Agences",
    emoji: "🎯",
    q: "Sous quelle agence BTS a-t-il fait ses débuts ?",
    answers: ["Big Hit Entertainment", "SM Entertainment", "YG Entertainment", "JYP Entertainment"],
    fact: "Big Hit est devenue HYBE en 2021, aujourd'hui l'un des plus grands groupes du secteur."
  },
  {
    cat: "Agences",
    emoji: "🏛️",
    q: "EXO, Red Velvet et aespa partagent la même agence. Laquelle ?",
    answers: ["SM Entertainment", "YG Entertainment", "JYP Entertainment", "Cube Entertainment"],
    fact: "SM Entertainment a été fondée en 1995 par Lee Soo-man, l'un des pionniers de la K-pop."
  },
  {
    cat: "Solos",
    emoji: "🏢",
    q: "Avec qui Rosé chante-t-elle le tube « APT. » (2024) ?",
    answers: ["Bruno Mars", "Ed Sheeran", "Justin Bieber", "The Weeknd"],
    fact: "Le titre vient d'un jeu d'alcool coréen très populaire, « apateu » (appartement)."
  },
  {
    cat: "Solos",
    emoji: "🐰",
    q: "Avec quel titre Jungkook a-t-il débuté n°1 du Billboard Hot 100 en 2023 ?",
    answers: ["Seven", "Butter", "Euphoria", "Fake Love"],
    fact: "« Seven » est un duo avec la rappeuse Latto. Quelques mois plus tôt, Jimin avait lui aussi décroché la 1re place avec « Like Crazy »."
  },
  {
    cat: "Solos",
    emoji: "🌹",
    q: "Quel est le titre du premier single solo de Lisa (2021) ?",
    answers: ["LALISA", "On The Ground", "SOLO", "FLOWER"],
    fact: "Les autres sont aussi des solos de BLACKPINK : « On The Ground » pour Rosé, « SOLO » pour Jennie et « FLOWER » pour Jisoo."
  },

  /* ---------- Nouveaux thèmes (QCM) ---------- */
  {
    cat: "Shows",
    emoji: "📺",
    q: "Quel groupe est né de la première saison de « Produce 101 » (2016) ?",
    answers: ["I.O.I", "Wanna One", "IZ*ONE", "X1"],
    fact: "Les saisons suivantes ont donné naissance à Wanna One, IZ*ONE et X1. Le public votait pour choisir les membres."
  },
  {
    cat: "Culture",
    emoji: "🙇",
    q: "Un idol appelle un artiste plus ancien « sunbae ». Ça veut dire…",
    answers: ["Un aîné dans le métier", "Un fan", "Un rival", "Un manager"],
    fact: "À l'inverse, un artiste plus jeune dans le métier est un « hoobae ». Le respect de l'ancienneté compte beaucoup."
  },
  {
    cat: "Culture",
    emoji: "📣",
    q: "En concert, les fans crient les noms des membres à des moments précis de la chanson. Comment ça s'appelle ?",
    answers: ["Le fanchant", "Le fancall", "Le fanservice", "Le fansign"],
    fact: "Les agences publient souvent un guide officiel du fanchant pour que tout le stade crie en même temps."
  },
  {
    cat: "Chorés",
    emoji: "🕺",
    q: "Qu'est-ce que le « point choreo » d'une chanson ?",
    answers: ["Le mouvement signature de la chorégraphie", "La partie la plus difficile", "Le solo du leader", "L'échauffement avant la scène"],
    fact: "Simple et facile à imiter, il est pensé pour que les fans le reproduisent… et que la chanson devienne virale."
  },
  {
    cat: "Chorés",
    emoji: "📱",
    q: "Un « dance challenge » sur les réseaux, c'est…",
    answers: ["Reproduire un extrait de chorée en vidéo, souvent avec d'autres artistes", "Un concours de danse à la télévision", "Une battle entre deux fandoms", "Un cours de danse en ligne"],
    fact: "Le « Any Song Challenge » de Zico, en 2020, a lancé la mode chez les idols."
  },
  {
    cat: "Histoire",
    emoji: "📼",
    q: "Quel groupe de 1996 est souvent considéré comme le premier groupe d'idols de la K-pop moderne ?",
    answers: ["H.O.T.", "SHINee", "BIGBANG", "Super Junior"],
    fact: "Avant eux, Seo Taiji and Boys avait déjà révolutionné la pop coréenne dès 1992."
  },
  {
    cat: "Histoire",
    emoji: "🧬",
    q: "On parle de « générations » de K-pop. BTS, EXO et TWICE appartiennent à la…",
    answers: ["3e génération", "1re génération", "2e génération", "5e génération"],
    fact: "BIGBANG et Girls' Generation sont, eux, des figures emblématiques de la 2e génération."
  },

  /* ---------- Vrai ou faux ---------- */
  {
    type: "vf",
    cat: "Hits",
    emoji: "📈",
    q: "« Love Yourself: Tear » de BTS a été le premier album de K-pop n°1 du Billboard 200.",
    truth: true,
    fact: "C'était en mai 2018, une première historique pour la K-pop aux États-Unis."
  },
  {
    type: "vf",
    cat: "Histoire",
    emoji: "🌴",
    q: "BLACKPINK a été le premier groupe féminin de K-pop à se produire à Coachella.",
    truth: true,
    fact: "C'était en 2019. Elles y sont revenues en 2023… cette fois en tête d'affiche !"
  },
  {
    type: "vf",
    cat: "Groupes",
    emoji: "🐴",
    q: "PSY est membre du groupe BIGBANG.",
    truth: false,
    fact: "PSY est un artiste solo. Il a en revanche été signé chez YG, la même agence que BIGBANG."
  },
  {
    type: "vf",
    cat: "Culture",
    emoji: "💁",
    q: "Une fille dit « oppa » pour parler d'un garçon plus âgé qu'elle.",
    truth: true,
    fact: "Un garçon, lui, dira « hyung » à un homme plus âgé. Les termes changent selon qui parle !"
  },
  {
    type: "vf",
    cat: "Shows",
    emoji: "🏆",
    q: "Dans un « survival show », des trainees s'affrontent pour intégrer un futur groupe.",
    truth: true,
    fact: "Sixteen (TWICE), I-LAND (ENHYPEN), Produce 101 (I.O.I)… beaucoup de groupes célèbres sont nés comme ça."
  },
  {
    type: "vf",
    cat: "Groupes",
    emoji: "🔢",
    q: "En K-pop, un groupe ne peut pas dépasser 9 membres.",
    truth: false,
    fact: "SEVENTEEN en compte 13, et NCT a réuni plus de 20 membres au total dans ses différentes unités."
  },
  {
    type: "vf",
    cat: "Culture",
    emoji: "🌊",
    q: "Le mot « hallyu » désigne la vague culturelle coréenne qui déferle dans le monde.",
    truth: true,
    fact: "Il signifie littéralement « vague coréenne » : K-pop, dramas, cinéma, cuisine…"
  },
  {
    type: "vf",
    cat: "Groupes",
    emoji: "🌏",
    q: "Toutes les membres de TWICE sont coréennes.",
    truth: false,
    fact: "Momo, Sana et Mina sont japonaises, et Tzuyu est taïwanaise."
  },

  /* ---------- Rébus émoji ---------- */
  {
    type: "emoji",
    cat: "Hits",
    riddle: "🧈",
    q: "Quel tube de BTS se cache derrière ce rébus ?",
    answers: ["Butter", "Dynamite", "Fire", "Idol"],
    fact: "« Butter » (2021) est resté 10 semaines n°1 du Billboard Hot 100."
  },
  {
    type: "emoji",
    cat: "Hits",
    riddle: "🔪❤️",
    q: "Quel titre de BLACKPINK se cache derrière ce rébus ?",
    answers: ["Kill This Love", "How You Like That", "Pink Venom", "Lovesick Girls"],
    fact: "Sorti en 2019, c'est aussi le nom de leur mini-album de la même année."
  },
  {
    type: "emoji",
    cat: "Hits",
    riddle: "🍦🎂",
    q: "Quel titre de Red Velvet se cache derrière ce rébus ?",
    answers: ["Ice Cream Cake", "Red Flavor", "Psycho", "Russian Roulette"],
    fact: "Le nom du groupe joue sur deux facettes : « Red » pour la pop pétillante, « Velvet » pour un style plus doux."
  },
  {
    type: "emoji",
    cat: "Hits",
    riddle: "🖤🐍",
    q: "Quel titre d'aespa se cache derrière ce rébus ?",
    answers: ["Black Mamba", "Next Level", "Savage", "Supernova"],
    fact: "C'est le single de leurs débuts, sorti en novembre 2020."
  },
  {
    type: "emoji",
    cat: "Hits",
    riddle: "❓❤️",
    q: "Quel titre de TWICE se cache derrière ce rébus ?",
    answers: ["What is Love?", "Fancy", "Likey", "Feel Special"],
    fact: "Dans le clip (2018), les membres rejouent des scènes de films romantiques célèbres."
  },
  {
    type: "emoji",
    cat: "Hits",
    riddle: "🤩👶",
    q: "Quel titre de BIGBANG se cache derrière ce rébus ?",
    answers: ["Fantastic Baby", "Bang Bang Bang", "Haru Haru", "Lies"],
    fact: "Sorti en 2012, c'est l'un des hymnes de soirée les plus célèbres de la K-pop."
  },

  /* ---------- Trouve l'intrus ---------- */
  {
    type: "intrus",
    cat: "Groupes",
    emoji: "🖤",
    q: "Laquelle n'est PAS membre de BLACKPINK ?",
    answers: ["Wendy", "Jisoo", "Jennie", "Rosé"],
    fact: "Wendy fait partie de Red Velvet. BLACKPINK, c'est Jisoo, Jennie, Rosé et Lisa."
  },
  {
    type: "intrus",
    cat: "Groupes",
    emoji: "💜",
    q: "Lequel n'est PAS membre de BTS ?",
    answers: ["Taeyong", "Jimin", "V", "Jin"],
    fact: "Taeyong est le leader de NCT 127."
  },
  {
    type: "intrus",
    cat: "Fandoms",
    emoji: "🎪",
    q: "Lequel n'est PAS un nom de fandom ?",
    answers: ["FANCY", "ARMY", "BLINK", "ONCE"],
    fact: "« Fancy » est un tube de TWICE sorti en 2019… pas un fandom !"
  },
  {
    type: "intrus",
    cat: "Hits",
    emoji: "🍭",
    q: "Laquelle n'est PAS une chanson de TWICE ?",
    answers: ["Dynamite", "Fancy", "TT", "Likey"],
    fact: "« Dynamite » est de BTS. « Fancy », « TT » et « Likey » sont bien de TWICE."
  },
  {
    type: "intrus",
    cat: "Groupes",
    emoji: "👯",
    q: "Lequel n'est PAS un groupe féminin ?",
    answers: ["SHINee", "ITZY", "Red Velvet", "MAMAMOO"],
    fact: "SHINee est un groupe masculin de SM Entertainment, qui a débuté en 2008."
  }
];

const QUIZ_LENGTH = 12;
const QUESTION_TIME = 20; // secondes

/* Réactions affichées après chaque réponse */
const REACTIONS = {
  good: [
    { emoji: "🔥", title: "Daebak !" },
    { emoji: "🤩", title: "Jjang ! Trop fort·e !" },
    { emoji: "💖", title: "Ton bias serait fier·e de toi" },
    { emoji: "✨", title: "Perfect all-kill !" },
    { emoji: "🫶", title: "Finger heart pour toi !" },
    { emoji: "🎉", title: "Le fandom t'applaudit !" }
  ],
  combo: [
    { emoji: "🚀", title: "COMBO ! Tu es inarrêtable" },
    { emoji: "🌋", title: "Ça brûle ! Combo en feu" },
    { emoji: "👑", title: "Mode leader activé" }
  ],
  bad: [
    { emoji: "😭", title: "Aigoo… presque !" },
    { emoji: "🥲", title: "Ton bias pleure en silence" },
    { emoji: "💔", title: "Ouch, un cœur brisé" },
    { emoji: "🙈", title: "On n'a rien vu, promis" },
    { emoji: "😵‍💫", title: "Le trainee s'est trompé de salle" }
  ],
  timeout: [
    { emoji: "⏰", title: "Le temps est écoulé !" },
    { emoji: "🐢", title: "Trop lent·e, le fancall est fini" }
  ]
};

/* Profils finaux, du plus bas au plus haut */
const PROFILES = [
  {
    min: 0,
    emoji: "🐣",
    title: "Trainee perdu·e dans les couloirs",
    desc: "Tu as poussé la mauvaise porte et tu te retrouves au milieu d'une répétition. Personne ne sait qui tu es, mais ton énergie est adorable. Les coachs voient du potentiel… quelque part. Très loin."
  },
  {
    min: 0.25,
    emoji: "🎧",
    title: "Fan casual du dimanche",
    desc: "Tu connais LE tube que tout le monde connaît et tu fredonnes les refrains en yaourt coréen. Ton lightstick est encore dans son emballage, mais ton cœur est déjà en train de basculer."
  },
  {
    min: 0.5,
    emoji: "🔋",
    title: "Stan en formation, lightstick chargé",
    desc: "Tu reconnais les groupes, tu commences à avoir un bias (et un bias wrecker qui te pose problème). Encore quelques nuits blanches à regarder des fancams et tu seras redoutable."
  },
  {
    min: 0.75,
    emoji: "🌟",
    title: "Idol en plein comeback",
    desc: "Tu maîtrises le lexique, les fandoms et les hits. Les autres fans te demandent conseil, et tu as un dossier entier de photocards bien rangées. Les agences te surveillent de près."
  },
  {
    min: 0.92,
    emoji: "👑",
    title: "Divinité suprême du fandom",
    desc: "Tu ne regardes pas les clips, tu les analyses image par image. Tu connais les dates de débuts par cœur et tu as déjà pleuré à un fanmeeting. Honnêtement, c'est la K-pop qui devrait passer un quiz sur toi."
  }
];

const STAGE_PREFIXES = ["Lil'", "Golden", "Neon", "Sweet", "Baby", "Mighty", "Cosmic", "Sugar", "Turbo", "Crystal"];
const FANDOM_SUFFIXES = ["IES", "LINGS", "BEAMS", "ZZY", "LOVERS", "STARS", "MOCHIS"];
const CONCEPTS = [
  "Pirates futuristes sous une pluie de paillettes",
  "Cyber-princesses qui travaillent dans un fast-food",
  "Vampires romantiques au lycée (mais végétariens)",
  "Cowboys de l'espace en pyjama",
  "Mafia élégante qui fait de la pâtisserie",
  "Fées du rétro-gaming dans une salle d'arcade",
  "Chevaliers médiévaux qui découvrent TikTok",
  "Sirènes en survêtement dans une piscine municipale",
  "Robots qui apprennent à aimer en faisant du karaoké",
  "Sorcières de la météo qui contrôlent les arcs-en-ciel"
];
const MASCOTS = ["🐰", "🐱", "🐻", "🦊", "🐥", "🐶", "🐹", "🐼"];
const FLOATERS = ["💖", "✨", "🎤", "🎧", "🌸", "💜", "⭐", "🫶", "🎶", "💫"];

/* Une phrase rigolote par couleur de lightstick (affichée dans le résultat) */
const LIGHTSTICKS = {
  pink: { name: "Rose bonbon", line: "Tu brilles comme un chewing-gum sous les projecteurs : impossible de t'ignorer au premier rang." },
  purple: { name: "Violet", line: "« I purple you » : tu as clairement révisé tes classiques, et ton cœur est déjà ARMY." },
  cyan: { name: "Cyan", line: "Calme, mystérieux·se et un peu glacial·e… jusqu'au refrain, où tu hurles plus fort que tout le stade." },
  gold: { name: "Or", line: "Tu ne viens pas soutenir un groupe : tu viens réclamer ton trophée de meilleur·e fan." },
  mint: { name: "Menthe", line: "Rafraîchissant·e comme un mochi glacé : le fandom t'adore ou te déteste, il n'y a pas d'entre-deux." }
};
