import { SquarePen, Video, Brush, Users, Trophy } from 'lucide-react'

// export const ACTIVE_ATHLETES = [
//   {
//     name: 'Paul & Mircea Popoacă',
//     imageSrc: '/paul_mircea.png',
//     imageAlt: 'Paul și Mircea',
//     club: 'Dinamo',
//     age: '16',
//     sport: 'Tennis',
//     dream: 'Ne dorim să jucăm la un turneu ITF, pe lună, în străinătate, pentru acumulare de experiență și puncte.',
//     objective: 'Participarea turnee ITF',
//     needs: [
//       { title: 'Deplasare la turneu', amount: 600 },
//       { title: 'Cazare pentru turneu', amount: 1000 }
//     ],
//     amountRaised: 0,
//     buttonText: 'Susține performanța lui Paul și Mircea',
//     campaignId: 'paul-mircea',
//     camapaignRunning: true
//   }
// ]

export const ACTIVE_ATHLETES = [
  {
    name: 'Alexandra Hudea',
    imageSrc: '/alexandra_hudea.png',
    imageAlt: 'Alexandra Hudea',
    age: '18',
    sport: 'Atletism',
    // specialty: '100m & 200m',
    dream: 'Vreau să ajung la Jocurile Olimpice și să câștig o medalie.',
    objective: 'Calificare Campionat European U20',
    needs: [
      { title: 'Pregătire specializată', amount: 400 },
      { title: 'Pantofi alergare pistă', amount: 350 }
    ],
    amountRaised: 0,
    buttonText: 'Susține performanța Alexandrei',
    camapaignRunning: true,
    campaignId: 'alexandra-hudea'
  }
]

export const COMING_SOON_ATHLETES = [
  {
    name: 'Alexandra Hudea',
    imageSrc: '/alexandra_hudea.png',
    imageAlt: 'Alexandra Hudea',
    age: '18',
    sport: 'Atletism',
    // specialty: '100m & 200m',
    dream: 'Vreau să ajung la Jocurile Olimpice și să câștig o medalie.',
    objective: 'Calificare Campionat European U20',
    needs: [
      { title: 'Pregătire specializată', amount: 400 },
      { title: 'Pantofi alergare pistă', amount: 350 }
    ],
    amountRaised: 0,
    buttonText: 'Susține performanța Alexandrei',
    camapaignRunning: false,
    campaignId: 'alexandra-hudea'
  },
  {
    name: 'Pleș Maia',
    imageSrc: '/ples_maia.png',
    imageAlt: 'Pleș Maia',
    age: '12',
    sport: 'Baschet',
    dream: 'Visez să reprezint România și să inspir alte generații!',
    objective: 'Turneu internațional cu echipa națională.',
    needs: [
      { title: 'Cantonament de pregătire intensivă ', amount: 700 },
      { title: 'Program nutrițional specializat', amount: 400 }
    ],
    amountRaised: 0,
    buttonText: 'Susține performanța Maiei',
    camapaignRunning: false,
    campaignId: 'ples-maia'
  },
  {
    name: 'Alexandru Cernea',
    imageSrc: '/alexandru_cernea.png',
    imageAlt: 'Alexandru Cernea',
    age: '12',
    sport: 'Baschet',
    dream: 'Îmi doresc să joc la un nivel cât mai înalt și să mă dezvolt continuu.',
    objective: 'Campionatul Balcanic',
    needs: [
      { title: 'Program mobilitate și agilitate', amount: 400 },
      { title: 'Pregătire tehnică individuală', amount: 500 }
    ],
    amountRaised: 0,
    buttonText: 'Susține performanța lui Alexandru',
    camapaignRunning: false
  }
]

export const TESTIMONIALS = [
  {
    author: 'Alex Zamfir',
    content: `Performanța, în orice domeniu, se face cu investiții majore. Când vine vorba de copii și juniori sportivi, în afara părinților nu prea mai vrea nimeni să se implice financiar, iar părinții au și ei limitele lor. Cred și sper ca această platformă să faciliteze accesul sportivilor către susținerea de care au nevoie și mai sper ca în câțiva ani această susținere, pornită aici, să dea roade.`,
    title: 'General Manager at THE FUNNY BRAND'
  },
  {
    author: 'Carla-Beatriz Bunta',
    content:
      'Am făcut la rândul meu mulți ani de sport și știu cât de greu poate fi pentru un sportiv de performanță să-și atingă adevăratul potențial. Această aplicație este o șansă reală pentru sportivii talentați să-și continue drumul spre visul lor. Cred că susținerea comunității poate face diferența, iar această inițiativă oferă exact acel sprijin de care e nevoie.',
    title: 'Fostă sportivă (tenis / înot), actual programator'
  },
  {
    author: 'Raul Reci',
    content: `M-am alăturat acestei mișcări pentru că, fiind și eu sportiv, știu cât de greu poate fi când nu ai suficient
            sprijin sau resurse. Proiectul tău mi se pare super util, iar faptul că vrei să creezi ceva care să ajute
            alți sportivi mă face să vreau să contribui și eu la construirea acestui mediu de susținere. E un proiect
            care îmi vorbește din inimă și cred că poate face o diferență reală pentru mulți tineri talentați.`,
    title: 'Sportiv (fotbal / darts)'
  },
  {
    author: 'Andrei Giarmati',
    content: `Cred cu tărie că acest proiect va avea un impact asupra viitorului tinerilor atleți din România. Îmi doresc să am plăcerea de a mă implica în acest proiect frumos și de a-l susține cât mai mult posibil pentru reușita pe care o merită.`,
    title: 'Antrenor și nutriționist'
  }
]

export const SUPPORTED_PROJECTS = {
  bucatariaSportivilor: {
    title: 'Bucătăria Sportivilor',
    subtitile: 'Hrană pentru performanță, fonduri pentru viitorul sportului',
    content:
      'În lumea sportului românesc, talentul adesea nu este suficient. Ionuț Adrian Munteanu, sportiv și instructor de kickboxing, a trăit personal această realitate dureroasă. La 15 ani, în loc să-și dedice timpul perfecționării tehnicii, a fost nevoit să muncească pentru a-și susține pasiunea. Visul său de performanță a fost umbrit de realitățile financiare, o poveste mult prea comună în sportul românesc.  Din această experiență s-a născut "Bucătăria Sportivilor", un concept care transformă o masă delicioasă într-un act de susținere pentru tinerii sportivi. Acest restaurant tip fast-food nu este doar un loc unde poți savura preparate gustoase gătite la jar, ci un motor de schimbare pentru comunitatea sportivă.  Modelul lor de business este remarcabil prin transparență și generozitate: după acoperirea cheltuielilor de operare și asigurarea unor salarii decente pentru echipă, TOATE profiturile sunt direcționate către: antrenamente gratuite pentru copiii din familii cu posibilități limitate, organizarea de competiții de kickboxing accesibile tuturor, acoperirea abonamentelor pentru tinerii pasionați care altfel ar abandona sportul.  Ce admirăm cel mai mult la Bucătăria Sportivilor este angajamentul pentru transparență totală. Prin grupul lor de Facebook, Ionuț și echipa sa împărtășesc regulat rapoarte financiare și actualizări despre impactul fondurilor generate. Această inițiativă demonstrează perfect că afacerile sociale pot crea modele sustenabile de sprijin pentru sport, o viziune pe care o împărtășim și la Athlete Path.  Te invităm să descoperi Bucătăria Sportivilor și să te alături acestei mișcări care transformă o simplă masă într-o investiție în viitorul sportului românesc.',
    imageSrc: '/bucataria_sportivilor.jpg',
    tags: ['Nutriție', 'Fundraising', 'Kickboxing'],
    benefits: [
      'Antrenamente gratuite pentru copiii din familii cu posibilități limitate',
      'Organizarea de competiții de kickboxing accesibile tuturor',
      'Acoperirea abonamentelor pentru tinerii pasionați care altfel ar abandona sportul'
    ],
    ctaText: 'Descoperă inițiativa',
    ctaLink: 'https://bucatariasportivilor.ro/',
    visitText: 'Vizitează',
    visitLink: 'https://www.facebook.com/share/16G6HHPiik/?mibextid=wwXIfr'
  }
}

// TEAM
export const TEAM_MEMBERS = [
  {
    name: 'Bogdan Pogăcean',
    role: 'Fondator & CEO',
    image: '/bogdan.jpeg',
    description: `După 12 ani de baschet, Bogdan este acum programator și fondatorul Athlete Path, un proiect de suflet prin care ajută sportivii să-și atingă potențialul maxim.`,
    linkedInProfileUrl: 'https://www.linkedin.com/in/pogadev/'
  },
  {
    name: 'Nikolina Ount',
    role: 'Co-Founder & Product Manager',
    image: '/nikolina.jpeg',
    description: `Nikolina aduce o experiență de peste 5 ani în managementul produselor digitale și este pasionată de sport, tehnologie și dezvoltarea personală.`,
    linkedInProfileUrl: 'https://www.linkedin.com/in/nikolina-ount-208737b0/'
  },
  {
    name: 'Ioana Stupariu',
    role: 'Advisor - Legal & Operations',
    image: '/ioana_stupariu.jpeg',
    description:
      'Jurist de profesie, Ioana lucrează îndeaproape cu startup-uri europene de 8 ani, ca advisor, mentor, sau co-fondator. Pentru ea, Athlete Path e îmbinarea perfectă dintre sport, mentorat, performanță și startupuri, arii pentru care a avut mereu un interes aparte.',
    linkedInProfileUrl: 'https://www.linkedin.com/in/ioanastupariu/'
  },
  {
    name: 'Adina Săniuță',
    role: 'Advisor - Marketing & Business',
    image: '/adina.png',
    description:
      'Adina este lector universitar în domeniul managementului și marketingului. Ea are peste 15 ani de experiență în marketing, acumulată în diverse industrii, inclusiv Retail, IT&C, FMCG, Construcții și politici publice.',
    linkedInProfileUrl: 'https://www.linkedin.com/in/adina-saniuta/'
  }
]

export const OPEN_ROLES = [
  {
    name: '[Numele Tău]',
    role: 'Creator de Conținut & Povești',
    icon: SquarePen,
    status: 'open',
    roles: [
      'Crearea de conținut (blog și social media)',
      'Interviuri cu sportivii și crearea de povești autentice',
      'Dezvoltarea strategiei de content și unei voci unice pentru brand'
    ]
  },
  {
    name: '[Numele Tău]',
    role: 'UI/UX Designer',
    icon: Brush,
    status: 'open',
    roles: [
      'Dezvoltarea identității vizuale',
      'Optimizarea experienței utilizatorilor',
      'Design-ul materialelor de marketing'
    ]
  },
  {
    name: '[Numele Tău]',
    role: 'Producător Video',
    icon: Video,
    status: 'soon',
    roles: [
      'Crearea materialelor video pentru sportivi',
      'Documentarea progresului și realizărilor',
      'Producția video-urilor pentru social media'
    ]
  },
  {
    name: '[Numele Tău]',
    role: 'Specialist Dezvoltare Sportivi',
    icon: Trophy,
    status: 'soon',
    roles: [
      'Dezvoltarea programelor de suport pentru sportivi',
      'Coordonarea parteneriatelor cu specialiști',
      'Monitorizarea progresului sportivilor'
    ]
  },
  {
    name: '[Numele Tău]',
    role: 'Coordonator Comunitate',
    icon: Users,
    status: 'soon',
    roles: [
      'Facilitarea comunicării între sportivi și susținători',
      'Coordonarea comunicării pe social media',
      'Organizarea evenimentelor și întâlnirilor'
    ]
  }
]

// FAQs
export const FAQS_MVP = {
  general: [
    {
      question: 'Cum sunt folosiți banii?',
      answer: `80% din contribuție merge direct către sportiv indiferent dacă este afiliat cu un club sau o organizație, 20% către platformă pentru dezvoltare și operare, sau 12% + 8% către clubul partener dacă există. Aceste procente sunt stabilite pentru faza de lansare și pot fi ajustate în timp, în funcție de evoluția platformei și a costurilor operaționale. Pentru transparență totală, toate modificările vor fi anunțate în prealabil, iar rapoartele financiare vor fi publicate periodic.`
    },
    {
      question: 'Care este suma minimă cu care pot susține un sportiv?',
      answer: `Suma minimă de susținere este de 5 EUR.`
    },
    {
      question: 'Ce beneficii primesc ca susținător?',
      answer: `Ca membru al Programului Fondator, vei primi:
      • Badge special "Founding Supporter".
      • Update-uri exclusive de la sportivii susținuți.
      • Beneficii permanente pe platformă.`
    },
    {
      question: 'Când se lansează platforma?',
      answer: `Suntem în etapa finală de dezvoltare. În prezent, colectăm primii 15 susținători și 15 sportivi care vor face parte din Programul Fondator. Aceștia vor beneficia de avantaje exclusive și acces prioritar la lansare.`
    }
  ],
  sportivi: [
    {
      question: 'Cum mă pot alătura ca sportiv?',
      answer: `În această etapă, selectăm primii 15 sportivi pentru Programul Fondator. Dacă ești interesat(ă), completează <a href="https://www.google.com" class="text-orange-700 underline hover:text-orange-800">acest formular</a> (durează mai puțin de 2 minute).`,
      isHTML: true
    },
    {
      question: 'Ce procent din fonduri primesc ca sportiv?',
      answer: `80% din toate contribuțiile merg direct către tine, indiferent dacă ești afiliat unui club sau independent. Acest procent este fix și transparent.`
    }
  ],
  cluburi: [
    {
      question: 'Care sunt beneficiile pentru cluburi?',
      answer: `Cluburile partenere primesc:
      • 8% din contribuțiile făcute către sportivii lor.
      • Vizibilitate crescută.`
    }
  ]
}

export const HOME_FAQS_SECTIONS = [
  {
    title: 'Informații Generale',
    data: FAQS_MVP.general
  },
  {
    title: 'Pentru Sportivi',
    data: FAQS_MVP.sportivi
  },
  {
    title: 'Pentru Cluburi',
    data: FAQS_MVP.cluburi
  }
]

const FIRST_CAMPAIGN_FAQS = {
  general: [
    {
      question: 'Când voi primi beneficiile asociate susținerii mele?',
      answer:
        'Lucrăm la implementarea sistemului complet de beneficii pentru Q3 2025. Te vom anunța pe email imediat ce acesta va fi disponibil.'
    },
    {
      question: 'Cum pot urmări progresul sportivului susținut?',
      answer:
        'Până la implementarea platformei complete, vei primi actualizări periodice pe email despre evoluția sportivului și rezultatele obținute.'
    },
    {
      question: 'Pot face o altă donație?',
      answer: 'Absolut! Poți susține același sportiv sau alți sportivi oricând prin pagina noastră de campanii.'
    }
  ]
}

export const SUCCESS_PAGE_FAQS_SECTION = [
  {
    title: '',
    data: FIRST_CAMPAIGN_FAQS.general
  }
]
