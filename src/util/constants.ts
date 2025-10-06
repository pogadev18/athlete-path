import { SquarePen, Video, Brush, Users, Trophy } from 'lucide-react'
import { env } from '@/env'

export const TESTIMONIALS = [
  {
    author: 'Alina Dițu',
    content: `Aleg să susțin această inițiativă deoarece cred în importanța sportului și a disciplinei în educația tinerilor și înțeleg cât de mult contează susținerea financiară când vine vorba de performanță. Sper ca acest proiect să ajungă în atenția cât mai multor sponsori pentru ca tinerii să aibă șansa de a-și atinge potențialul maxim.`,
    title: 'Susținătoare a sportivilor de pe Athlete Path'
  },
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
    role: 'Fondator',
    image: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/team/Bogdan.jpg`,
    description: `După 12 ani de baschet, Bogdan este acum programator și fondatorul Athlete Path, un proiect de suflet prin care ajută sportivii să-și atingă potențialul maxim.`,
    linkedInProfileUrl: 'https://www.linkedin.com/in/pogadev/'
  },
  {
    name: 'Nikolina Ount',
    role: 'Product Manager',
    image: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/team/Nikolina.jpeg`,
    description: `Nikolina aduce o experiență de peste 5 ani în managementul produselor digitale și este pasionată de sport, tehnologie și dezvoltarea personală.`,
    linkedInProfileUrl: 'https://www.linkedin.com/in/nikolina-ount-208737b0/'
  },
  {
    name: 'Andrea Pintican',
    role: 'Creator de Conținut & Povești',
    image: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/team/Andreea.jpg`,
    description: `Andrea este creatoare de conținut și povești, pasionată de sport și tehnologie. Ea ne ajută să creăm povești autentice și interesante pentru sportivii noștri.`,
    linkedInProfileUrl: 'https://www.linkedin.com/in/andrea-pintican-b1a33231a/'
  },
  {
    name: 'Răzvan Cian',
    role: 'Producător Video',
    image: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/team/Razvan.jpg`,
    description: `Răzvan este producătorul nostru video la Athlete Path. El surprinde momentele importante din parcursul sportivilor, documentează progresul și realizările lor și transformă totul în conținut video atractiv pentru social media.`,
    linkedInProfileUrl: 'https://www.linkedin.com/in/cian-razvan-508808377/'
  }
  // {
  //   name: 'Cristian Boiangiu',
  //   role: 'Advisor - Partnerships',
  //   image: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/team/cristian.jpeg`,
  //   description:
  //     'Cu o vastă experiență în management sportiv național (Divizia A) și turism internațional (job-uri în SUA, Singapore și în prezent Germania), Cristian luptă să obțină cele mai bune parteneriate pentru sportivii Athlete Path, fiind convins că infrastructura și expunerea globală sunt esențiale pentru performanța sportivă românească de top.',
  //   linkedInProfileUrl: 'https://www.linkedin.com/in/boiangiu/'
  // }
]

export const ADVISORS = [
  {
    name: 'Ioana Stupariu',
    role: 'Legal & Operations',
    image: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/team/ioana_stupariu.jpeg`,
    description:
      'Jurist de profesie, Ioana lucrează îndeaproape cu startup-uri europene de 8 ani, ca advisor, mentor, sau co-fondator. Pentru ea, Athlete Path e îmbinarea perfectă dintre sport, mentorat, performanță și startupuri, arii pentru care a avut mereu un interes aparte.',
    linkedInProfileUrl: 'https://www.linkedin.com/in/ioanastupariu/'
  }
]

export const OPEN_ROLES = [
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
      answer: `Ca suținător, vei beneficia de:
      • Abonare recurentă la sportivul ales, pentru a-l susține constant în parcursul său.
      • Acces la un „Jurnal de susținător”, unde poți urmări impactul concret al contribuțiilor tale.
      • Posibilitatea de a interacționa direct cu sportivul, prin mesaje și actualizări personalizate.
      • Vei deveni, oficial, parte din echipa lui, primind periodic update-uri exclusive
      • Vizibilitate crescută pe platformă, în calitate de membru activ al comunității
      • Reduceri speciale oferite de partenerii noștri
      • Oportunitatea de a colabora cu echipa Athlete Path, de a apărea în materiale video de promovare și în viitoarele podcasturi
      • Posibilitatea de a-ți promova brandul sau afacerea, dacă este cazul`
    }
  ],
  sportivi: [
    {
      question: 'Cum mă pot alătura ca sportiv?',
      answer: `Îți poți creea un cont <a href='https://www.athletepath.pro/athlete/create-account' class="text-primaryOrange underline hover:text-orange-700">aici</a>`,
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

// PARTNERS
export const PARTNERS = [
  {
    name: 'Plus Coaching',
    logo: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/misc/coaching_plus.png`,
    website: 'https://pluscoaching.ro/acasa',
    description:
      'La PLUS COACHING, te ghidăm către excelență prin strategii personalizate de coaching, fie că vrei să îți depășești limitele în sport, să-ți maximizezi potențialul în afaceri sau vrei să te dezvolți pe plan personal.'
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
