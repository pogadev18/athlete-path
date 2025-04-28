import { SquarePen, Video, Brush, Users, Trophy } from 'lucide-react'

import { env } from '@/env'
import { desc } from 'drizzle-orm'

// export const ACTIVE_ATHLETES = []

export const ACTIVE_ATHLETES = [
  {
    id: 'paul-mircea-athlete',
    name: 'Paul și Mircea Popoacă',
    imageSrc: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/6.jpeg`,
    imageAlt: 'Paul și Mircea',
    club: 'Dinamo',
    age: '16',
    sport: 'Tennis',
    dream:
      'Ne dorim să devenim „dublul de aur al României”, să participăm la un turneu Grand Slam și să ne reprezentăm țara la competiții internaționale.',
    buttonText: 'Susține performanța lui Paul și Mircea',
    campaign: {
      id: 'paul-mircea',
      amountRaised: 0,
      isRunning: true,
      endDate: '2025-05-18', // YYYY-MM-DD
      objective: 'Participare turneu Republica Moldova J30 (19 Mai - 23 Mai 2025)',
      needs: [
        { title: 'Cazare', amount: 300 },
        { title: 'Transport', amount: 160 },
        { title: 'Masă', amount: 220 },
        { title: 'Racordaj rachete', amount: 60 },
        { title: 'Taxă înscriere turneu', amount: 130 }
      ]
    }
  }
]

export const COMING_SOON_ATHLETES = [
  // {
  //   name: 'Paul și Mircea Popoacă',
  //   imageSrc: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/6.jpeg`,
  //   imageAlt: 'Paul și Mircea',
  //   club: 'Dinamo',
  //   age: '16',
  //   sport: 'Tennis',
  //   dream:
  //     'Ne dorim să devenim „dublul de aur al României”, să participăm la un turneu Grand Slam și să ne reprezentăm țara la competiții internaționale.',
  //   buttonText: 'Susține performanța lui Paul și Mircea',
  //   campaign: {
  //     id: 'paul-mircea',
  //     amountRaised: 0,
  //     isRunning: false,
  //     endDate: '2025-05-18', // YYYY-MM-DD
  //     objective: 'Participare turneu Republica Moldova J30 (19 Mai - 23 Mai 2025)',
  //     needs: [
  //       { title: 'Cazare', amount: 300 },
  //       { title: 'Transport', amount: 160 },
  //       { title: 'Masă', amount: 220 },
  //       { title: 'Racordaj rachete', amount: 60 },
  //       { title: 'Taxă înscriere turneu', amount: 130 }
  //     ]
  //   }
  // },
  {
    name: 'Alexandra Hudea',
    imageSrc: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/alexandra_hudea/alexandra_hudea.png`,
    imageAlt: 'Alexandra Hudea',
    age: '18',
    sport: 'Atletism',
    specialty: '100m & 200m',
    dream: 'Vreau să ajung la Jocurile Olimpice și să câștig o medalie.',
    buttonText: 'Susține performanța Alexandrei',
    campaign: {
      id: 'alexandra-hudea',
      amountRaised: 0,
      isRunning: false,
      endDate: '2025-09-16',
      objective: 'Calificare Campionat European U20',
      needs: [
        { title: 'Pregătire specializată', amount: 400 },
        { title: 'Pantofi alergare pistă', amount: 350 }
      ]
    }
  }
  // {
  //   name: 'Pleș Maia',
  //   imageSrc: '/ples_maia.png',
  //   imageAlt: 'Pleș Maia',
  //   age: '12',
  //   sport: 'Baschet',
  //   dream: 'Visez să reprezint România și să inspir alte generații!',
  //   objective: 'Turneu internațional cu echipa națională.',
  //   needs: [
  //     { title: 'Cantonament de pregătire intensivă ', amount: 700 },
  //     { title: 'Program nutrițional specializat', amount: 400 }
  //   ],
  //   amountRaised: 0,
  //   buttonText: 'Susține performanța Maiei',
  //   camapaignRunning: false,
  //   campaignId: 'ples-maia'
  // },
  // {
  //   name: 'Alexandru Cernea',
  //   imageSrc: '/alexandru_cernea.png',
  //   imageAlt: 'Alexandru Cernea',
  //   age: '12',
  //   sport: 'Baschet',
  //   dream: 'Îmi doresc să joc la un nivel cât mai înalt și să mă dezvolt continuu.',
  //   objective: 'Campionatul Balcanic',
  //   needs: [
  //     { title: 'Program mobilitate și agilitate', amount: 400 },
  //     { title: 'Pregătire tehnică individuală', amount: 500 }
  //   ],
  //   amountRaised: 0,
  //   buttonText: 'Susține performanța lui Alexandru',
  //   camapaignRunning: false
  // }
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
    imageSrc: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/misc/bucataria_sportivilor.jpg`,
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
    image: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/team/bogdan.jpeg`,
    description: `După 12 ani de baschet, Bogdan este acum programator și fondatorul Athlete Path, un proiect de suflet prin care ajută sportivii să-și atingă potențialul maxim.`,
    linkedInProfileUrl: 'https://www.linkedin.com/in/pogadev/'
  },
  {
    name: 'Nikolina Ount',
    role: 'Co-Founder & Product Manager',
    image: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/team/nikolina.jpeg`,
    description: `Nikolina aduce o experiență de peste 5 ani în managementul produselor digitale și este pasionată de sport, tehnologie și dezvoltarea personală.`,
    linkedInProfileUrl: 'https://www.linkedin.com/in/nikolina-ount-208737b0/'
  },
  {
    name: 'Ioana Stupariu',
    role: 'Advisor - Legal & Operations',
    image: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/team/ioana_stupariu.jpeg`,
    description:
      'Jurist de profesie, Ioana lucrează îndeaproape cu startup-uri europene de 8 ani, ca advisor, mentor, sau co-fondator. Pentru ea, Athlete Path e îmbinarea perfectă dintre sport, mentorat, performanță și startupuri, arii pentru care a avut mereu un interes aparte.',
    linkedInProfileUrl: 'https://www.linkedin.com/in/ioanastupariu/'
  },
  // {
  //   name: 'Adina Săniuță',
  //   role: 'Advisor - Marketing & Business',
  //   image: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/team/adina.png`,
  //   description:
  //     'Adina este lector universitar în domeniul managementului și marketingului. Ea are peste 15 ani de experiență în marketing, acumulată în diverse industrii, inclusiv Retail, IT&C, FMCG, Construcții și politici publice.',
  //   linkedInProfileUrl: 'https://www.linkedin.com/in/adina-saniuta/'
  // },
  {
    name: 'Cristian Boiangiu',
    role: 'Advisor - Partnerships',
    image: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/team/cristian.jpeg`,
    description:
      'Cu o vastă experiență în management sportiv național (Divizia A) și turism internațional (job-uri în SUA, Singapore și în prezent Germania), Cristian luptă să obțină cele mai bune parteneriate pentru sportivii Athlete Path, fiind convins că infrastructura și expunerea globală sunt esențiale pentru performanța sportivă românească de top.',
    linkedInProfileUrl: 'https://www.linkedin.com/in/boiangiu/'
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
      answer: `80% din contribuție merge direct către sportiv, 20% către platformă pentru dezvoltare și operare. Aceste procente sunt stabilite pentru faza de lansare și pot fi ajustate în timp, în funcție de evoluția platformei și a costurilor operaționale. Pentru transparență totală, toate modificările vor fi anunțate în prealabil, iar rapoartele financiare vor fi publicate periodic.`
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
      answer: `Suntem entuziasmați să anunțăm că platforma Athlete Path își deschide porțile pentru prima campanie oficială în data de 8 Aprilie, 2025.`
    }
  ],
  sportivi: [
    {
      question: 'Cum mă pot alătura ca sportiv?',
      answer:
        'În această etapă, selectăm primii 15 sportivi pentru Programul Fondator. Dacă ești interesat(ă), completează <a href="https://forms.gle/AQrafQpCb5KPoSzH7" target="_blank" class="text-primaryOrange underline hover:text-orange-700">acest formular</a> (durează mai puțin de 2 minute).',
      isHTML: true
    },
    {
      question: 'Ce procent din fonduri primesc ca sportiv?',
      answer: `80% din toate contribuțiile merg direct către tine, indiferent dacă ești afiliat unui club sau independent. Acest procent este fix și transparent.`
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
      question: 'Cum pot urmări progresul sportivului susținut și a platformei?',
      answer:
        'Până la implementarea platformei complete, vei primi actualizări periodice pe email despre evoluția sportivului și rezultatele obținute.'
    },
    {
      question: 'Pot contribui cu o altă susținere?',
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
