import { env } from '@/env'

import type { MediaItem } from '@/components/campaign/media'

export const ACTIVE_ATHLETES = [
  {
    id: 'duna-andrei',
    name: 'Dună Andrei',
    imageSrc: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/andrei_duna /6.jpeg`,
    imageAlt: 'Duna Andrei',
    club: 'Andrei Dună Academy',
    age: '18',
    sport: 'Formula 4 / Automobilism',
    dream: 'Îmi doresc să ajung în Formula 1 și să scriu istorie pentru țara mea.',
    buttonText: 'Susține performanța lui Andrei',
    // Sport-specific data for achievements tab
    sportInfo: {
      type: 'F4',
      rankingCategories: [],
      achievementTypes: [{ id: 'all', name: 'Toate' }]
    },
    achievements: [
      {
        id: 'andrei-radical-cup-2023-stage1',
        title: 'Campionatul Radical Cup ROMANIA - Etapa 1',
        date: '2023',
        place: 'LOCUL 2',
        category: 'clasa SR1',
        type: 'championship',
        vehicle: 'prototip Radical SR1'
      },
      {
        id: 'andrei-radical-cup-2023-stage2',
        title: 'Campionatul Radical Cup ROMANIA - Etapa 2',
        date: '2023',
        place: 'LOCUL 2',
        category: 'clasa SR1',
        type: 'championship',
        vehicle: 'prototip Radical SR1'
      },
      {
        id: 'andrei-radical-cup-2023-stage3',
        title: 'Campionatul Radical Cup ROMANIA - Etapa 3',
        date: '2023',
        place: 'LOCUL 1',
        category: 'clasa SR1',
        type: 'championship',
        vehicle: 'prototip Radical SR1'
      },
      {
        id: 'andrei-formula4-2023',
        title: 'Campionatul Francez de Formula 4',
        date: '2023',
        place: 'LOCUL 17',
        category: 'Formula 4',
        type: 'international-championship',
        vehicle: 'monopost Mygale M21 - F4',
        details: 'Franța, Italia, Belgia - Clasare finală după 7 etape de concurs'
      },

      // 2022 Achievements
      {
        id: 'andrei-res-2022',
        title: 'Campionatul Național de Anduranță - Romanian Endurance Series (RES)',
        date: '2022',
        place: 'LOCUL 2',
        category: 'clasa A1',
        type: 'championship',
        vehicle: 'Peugeot 208'
      },
      {
        id: 'andrei-slalom-paralel-2022-stage2',
        title: 'Campionatul Național de Slalom Paralel - Etapa II',
        date: '2022',
        place: 'LOCUL 1',
        category: 'Junior',
        type: 'championship',
        vehicle: 'Suzuki Swift'
      },
      {
        id: 'andrei-slalom-paralel-2022-stage3',
        title: 'Campionatul Național de Slalom Paralel - Etapa III',
        date: '2022',
        place: 'LOCUL 4',
        category: 'Junior',
        type: 'championship',
        vehicle: 'Suzuki Swift'
      },
      {
        id: 'andrei-super-rally-2022-mangalia',
        title: 'Campionatul Național de Super Rally - Etapa I Mangalia',
        date: '2022',
        place: 'LOCUL 4',
        category: 'Clasa 2B',
        type: 'championship',
        vehicle: 'prototip Mitjet',
        team: 'Unicredit Leasing Team'
      },
      {
        id: 'andrei-super-rally-2022-targu-mures',
        title: 'Campionatul Național de Super Rally - Etapa II Târgu Mureș',
        date: '2022',
        place: 'LOCUL 4',
        category: 'Clasa 2B',
        type: 'championship',
        vehicle: 'prototip Mitjet',
        team: 'Unicredit Leasing Team'
      },
      {
        id: 'andrei-super-rally-2022-final',
        title: 'Campionatul Național de Super Rally - Clasament anual',
        date: '2022',
        place: 'LOCUL 8',
        category: 'Open',
        type: 'championship',
        vehicle: 'prototip Mitjet',
        details: 'dintr-un total de 28 de participanți'
      },

      // 2021 Achievements
      {
        id: 'andrei-slalom-paralel-2021-stage1',
        title: 'Campionatul Național de Slalom Paralel - Etapa I',
        date: '2021',
        place: 'LOCUL 1',
        category: 'Junior',
        type: 'championship'
      },
      {
        id: 'andrei-slalom-paralel-2021-stage3',
        title: 'Campionatul Național de Slalom Paralel - Etapa III',
        date: '2021',
        place: 'LOCUL 3',
        category: 'Junior',
        type: 'championship'
      },
      {
        id: 'andrei-slalom-paralel-2021-stage4',
        title: 'Campionatul Național de Slalom Paralel - Etapa IV',
        date: '2021',
        place: 'LOCUL 3',
        category: 'Junior',
        type: 'championship'
      },
      {
        id: 'andrei-slalom-paralel-2021-stage5',
        title: 'Campionatul Național de Slalom Paralel - Etapa V',
        date: '2021',
        place: 'LOCUL 3',
        category: 'Junior',
        type: 'championship'
      },
      {
        id: 'andrei-slalom-paralel-2021-final',
        title: 'Campionatul Național de Slalom Paralel - Clasament anual',
        date: '2021',
        place: 'LOCUL 3',
        category: 'Junior',
        type: 'championship',
        details: 'Locul IV la Open dintr-un total de 50 de participanți'
      },
      {
        id: 'andrei-rallycross-2021-stage1',
        title: 'Campionatul Național de RallyCross - Etapa I',
        date: '2021',
        place: 'LOCUL 2',
        category: 'Junior',
        type: 'championship'
      },
      {
        id: 'andrei-rallycross-2021-stage4',
        title: 'Campionatul Național de RallyCross - Etapa IV',
        date: '2021',
        place: 'LOCUL 1',
        category: 'Junior',
        type: 'championship'
      },
      {
        id: 'andrei-rallycross-2021-stage5',
        title: 'Campionatul Național de RallyCross - Etapa V',
        date: '2021',
        place: 'LOCUL 1',
        category: 'Junior',
        type: 'championship'
      },
      {
        id: 'andrei-rallycross-2021-final',
        title: 'Campionatul Național de RallyCross - Clasament anual',
        date: '2021',
        place: 'LOCUL 8',
        category: 'General',
        type: 'championship'
      },
      {
        id: 'andrei-res-2021',
        title: 'Campionatul Național de Anduranță - Romanian Endurance Series (RES)',
        date: '2021',
        place: 'LOCUL 2',
        category: 'clasa A1',
        type: 'championship',
        details: 'Etapa 6'
      },

      // 2020 Achievements
      {
        id: 'andrei-rallycross-2020-stage2',
        title: 'Campionatul Național de RallyCross - Etapa II',
        date: '2020',
        place: 'LOCUL 1',
        category: 'Junior',
        type: 'championship'
      },
      {
        id: 'andrei-rallycross-2020-stage4',
        title: 'Campionatul Național de RallyCross - Etapa IV',
        date: '2020',
        place: 'LOCUL 3',
        category: 'Junior',
        type: 'championship'
      },
      {
        id: 'andrei-slalom-paralel-2020-stage2',
        title: 'Campionatul Național de Slalom Paralel - Etapa II',
        date: '2020',
        place: 'LOCUL 1',
        category: 'Junior',
        type: 'championship'
      },
      {
        id: 'andrei-slalom-paralel-2020-stage3',
        title: 'Campionatul Național de Slalom Paralel - Etapa III',
        date: '2020',
        place: 'LOCUL 1',
        category: 'Junior',
        type: 'championship',
        details: 'Locul 2 la Open dintr-un total de 28 de participanți'
      }
    ],
    campaigns: [
      {
        id: 'duna-andrei-c-1',
        amountRaised: 0,
        isRunning: true,
        title: 'Test',
        createdAt: '2025-05-28',
        endDate: '2025-07-10', // YYYY-MM-DD
        objective: 'Sprijin pentru echipament',
        needs: [
          { title: 'Pantofi de curse', amount: 300 },
          { title: 'HANS (Head and Neck Support) din carbon', amount: 1200 },
          { title: 'Ședință individuală de psihologie sportivă', amount: 60 }
        ]
      }
    ],
    media: {
      photos: [
        {
          id: 'andrei-duna-1',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/andrei_duna /1.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/andrei_duna /1.jpeg`,
          alt: 'Andrei Dună în Formula 4'
        },
        {
          id: 'andrei-duna-2',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/andrei_duna /2.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/andrei_duna /2.jpeg`,
          alt: 'Andrei Dună în Formula 4'
        },
        {
          id: 'andrei-duna-3',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/andrei_duna /3.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/andrei_duna /3.jpeg`,
          alt: 'Andrei Dună în Formula 4'
        },
        {
          id: 'andrei-duna-4',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/andrei_duna /4.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/andrei_duna /4.jpeg`,
          alt: 'Andrei Dună în Formula 4'
        },
        {
          id: 'andrei-duna-5',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/andrei_duna /5.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/andrei_duna /5.jpeg`,
          alt: 'Andrei Dună în Formula 4'
        },
        {
          id: 'andrei-duna-6',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/andrei_duna /6.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/andrei_duna /6.jpeg`,
          alt: 'Andrei Dună în Formula 4'
        }
      ],
      videos: [
        {
          id: 'andrei-duna-v-1',
          type: 'video',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/andrei_duna/1.mp4`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/andrei_duna /5.jpeg`,
          alt: 'Moment din antrenament'
        },
        {
          id: 'andrei-duna-v-2',
          type: 'video',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/andrei_duna/2.mp4`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/andrei_duna /5.jpeg`,
          alt: 'Moment din antrenament'
        }
      ]
    }
  },
  {
    id: 'alexis-luca-stan',
    name: 'Alexis Stan',
    imageSrc: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/alexis_stan/2.png`,
    imageAlt: 'Alexis Stan',
    club: 'RoDrift Academy',
    age: '10',
    sport: 'Automobilism (Drifting)',
    dream: 'Visez la titlul mondial. Vreau să devin un campion internațional.',
    buttonText: 'Susține performanța lui Alexis',
    sportInfo: {
      type: 'Automobilism',
      rankingCategories: [],
      achievementTypes: []
    },
    type: 'brand-ambassador',
    achievements: [
      {
        id: 'alexis-stan-debut-2024',
        title: 'Debut Campionatul Național RoDrift',
        date: '2024',
        place: 'LOCUL I',
        category: 'Cel mai tânăr pilot licențiat din Europa',
        type: 'championship'
      },
      {
        id: 'alexis-stan-season-2024',
        title: 'Campionatul Național RoDrift - Sezon complet',
        date: '2024',
        place: 'LOCUL III',
        category: 'Clasament general - primul sezon',
        type: 'championship'
      },
      {
        id: 'alexis-stan-2025-debut',
        title: 'Lucrează la stabilirea unui nou record mondial',
        date: '2025',
        place: 'Record',
        type: 'special',
        isSpecial: true
        // category: 'Prima etapă din noul sezon',
      },
      {
        id: 'alexis-stan-2025-debut',
        title: 'Debut sezon nou RoDrift',
        date: '2025',
        place: 'LOCUL I',
        category: 'Prima etapă din noul sezon',
        type: 'tournament'
      }
    ],
    campaigns: [
      {
        id: 'alexis-luca-stan-c-1',
        amountRaised: 0,
        isRunning: true,
        createdAt: '2025-06-02',
        endDate: '2025-07-18', // YYYY-MM-DD
        objective: 'Etapă campionat național, sprijin pentru turneul de drifting din Polonia, pregătire mentală',
        needs: [
          { title: 'Etapa STREET (Transilvania Motorring)', amount: 2500 },
          { title: 'Pilot DEMO la Campionatul Mondial Drift Masters (Polonia)', amount: 5000 },
          { title: 'Ședințe individuale de psihologie sportivă', amount: 240 }
        ]
      }
    ],
    media: {
      photos: [
        {
          id: 'alc-1',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/alexis_stan/1.png`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/alexis_stan/1.png`,
          alt: 'Remus Florin în ring'
        },
        {
          id: 'alc-2',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/alexis_stan/2.png`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/alexis_stan/2.png`,
          alt: 'Remus Florin în ring'
        },
        {
          id: 'alc-3',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/alexis_stan/3.png`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/alexis_stan/3.png`,
          alt: 'Remus Florin în ring'
        },
        {
          id: 'alc-4',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/alexis_stan/4.png`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/alexis_stan/4.png`,
          alt: 'Remus Florin în ring'
        },
        {
          id: 'alc-5',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/alexis_stan/5.jpg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/alexis_stan/5.jpg`,
          alt: 'Remus Florin în ring'
        },
        {
          id: 'alc-6',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/alexis_stan/6.jpg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/alexis_stan/6.jpg`,
          alt: 'Remus Florin în ring'
        },
        {
          id: 'alc-7',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/alexis_stan/7.jpg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/alexis_stan/7.jpg`,
          alt: 'Remus Florin în ring'
        },
        {
          id: 'alc-8',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/alexis_stan/8.jpg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/alexis_stan/8.jpg`,
          alt: 'Remus Florin în ring'
        },
        {
          id: 'alc-9',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/alexis_stan/9.jpg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/alexis_stan/9.jpg`,
          alt: 'Remus Florin în ring'
        },
        {
          id: 'alc-10',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/alexis_stan/10.jpg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/alexis_stan/10.jpg`,
          alt: 'Remus Florin în ring'
        }
      ],
      videos: []
    }
  },
  {
    id: 'ionescu-tudor-stefan',
    name: 'Tudor Ionescu',
    imageSrc: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/tudor_ionescu/1.jpg`,
    imageAlt: 'Tudor Ionescu',
    club: 'Bucovina Tennis / Arcprotenis',
    age: '16',
    sport: 'Tennis',
    dream:
      'Îmi imaginez ziua când voi câștiga un Grand Slam ca fiind cea mai fericită zi, un vis împlinit, alături de echipa mea și familie.',
    buttonText: 'Susține performanța lui Tudor',
    // Sport-specific data for achievements tab
    sportInfo: {
      type: 'Tennis',
      rankingCategories: []
    },
    achievements: [
      {
        id: 'tudor-national-indoor-u16-2025-doubles',
        title: 'Campionatele Nationale Individuale Indoor U16',
        date: '2025',
        place: 'LOCUL 1',
        category: 'Dublu',
        type: 'national-championship',
        organization: 'FRT',
        imageUrl: '/athletes/tudor/national-indoor-u16-2025.jpg'
      },
      {
        id: 'tudor-national-indoor-u16-2025-singles',
        title: 'Campionatele Nationale Individuale Indoor U16',
        date: '2025',
        place: 'LOCUL 2',
        category: 'Simplu',
        type: 'national-championship',
        organization: 'FRT',
        imageUrl: '/athletes/tudor/national-indoor-u16-2025-singles.jpg'
      },
      {
        id: 'tudor-montenegro-cup-2023',
        title: 'Montenegro Cup 2023',
        date: '2023',
        place: 'WINNER',
        category: 'Tennis Europe U14',
        type: 'international-tournament',
        location: 'Niksic, Montenegro',
        imageUrl: '/athletes/tudor/montenegro-cup-2023.jpg'
      },
      {
        id: 'tudor-banska-bystrica-cup-2023',
        title: 'TEJT 3 U14 Banska Bystrica Cup',
        date: '2023',
        place: 'WINNER',
        category: 'Singles & Final Double',
        type: 'international-tournament',
        location: 'Banska Bystrica, Slovakia',
        imageUrl: '/athletes/tudor/banska-bystrica-2023.jpg'
      },
      {
        id: 'tudor-premium-trophy-campina-2024',
        title: 'Premium Trophy Campina',
        date: '2024',
        place: 'WINNER',
        category: 'Tennis Europe U16 Singles',
        type: 'international-tournament',
        location: 'Campina, Romania',
        imageUrl: '/athletes/tudor/premium-trophy-2024.jpg'
      },
      {
        id: 'tudor-champions-bowl-2023',
        title: 'Champions Bowl 2023',
        date: '2023',
        place: 'CAMPEON CADETE',
        category: 'Tennis Europe U16',
        type: 'international-tournament',
        location: 'Valencia, Spain',
        imageUrl: '/athletes/tudor/champions-bowl-2023.jpg'
      },
      {
        id: 'tudor-juan-carlos-ferrero-2023',
        title: 'TE U14 Juan Carlos Ferrero',
        date: '2023',
        place: 'FINALIST',
        category: 'Tennis Europe U14 Singles',
        type: 'international-tournament',
        location: 'Villena, Spain',
        imageUrl: '/athletes/tudor/jc-ferrero-2023.jpg'
      },
      {
        id: 'tudor-sg-junior-cup-2023',
        title: 'SG Junior Cup 2023',
        date: '2023',
        place: 'FINALIST',
        category: 'Tennis Europe U14 Singles',
        type: 'international-tournament',
        location: 'Chisinau, Moldova',
        imageUrl: '/athletes/tudor/sg-junior-cup-2023.jpg'
      },
      {
        id: 'tudor-national-outdoor-u16-2024-team',
        title: 'Campionatele Nationale Pe Echipe Outdoor U16',
        date: '2024',
        place: 'LOCUL 2',
        category: 'Dublu',
        type: 'national-championship',
        organization: 'FRT',
        imageUrl: '/athletes/tudor/national-outdoor-u16-2024.jpg'
      },
      {
        id: 'tudor-satu-mare-2024',
        title: 'J30 Satu Mare',
        date: '2024',
        place: 'SEMIFINALS',
        category: 'ITF U18 Singles',
        type: 'international-tournament',
        location: 'Satu Mare, Romania',
        imageUrl: '/athletes/tudor/satu-mare-2024.jpg'
      }
    ],
    campaigns: [
      {
        id: 'ionescu-tudor-stefan-c-1',
        amountRaised: 0,
        isRunning: true,
        createdAt: '2025-05-28',
        endDate: '2025-06-24', // YYYY-MM-DD
        objective: 'Participare la 2 turnee consecutive (sportiv și antrenor)',
        tournaments: ['Timișoara ITF J60 (24 Iunie - 29 Iunie)', 'Timișoara ITF J100 (1 Iulie - 6 Iulie)'],
        needs: [
          { title: 'Transport', amount: 360 },
          { title: 'Cazare', amount: 600 },
          { title: 'Masă', amount: 1200 },
          { title: 'Racordaj rachete', amount: 120 },
          { title: 'Taxa înscriere turnee', amount: 180 }
        ]
      }
    ],
    media: {
      photos: [
        {
          id: 'tudor-ionescu-stefan-1',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/tudor_ionescu/1.jpg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/tudor_ionescu/1.jpg`,
          alt: 'Tudor Ionescu în competiție'
        },
        {
          id: 'tudor-ionescu-stefan-2',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/tudor_ionescu/2.jpg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/tudor_ionescu/2.jpg`,
          alt: 'Tudor Ionescu în competiție'
        },
        {
          id: 'tudor-ionescu-stefan-3',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/tudor_ionescu/3.jpg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/tudor_ionescu/3.jpg`,
          alt: 'Tudor Ionescu în competiție'
        },
        {
          id: 'tudor-ionescu-stefan-5',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/tudor_ionescu/5.jpg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/tudor_ionescu/5.jpg`,
          alt: 'Tudor Ionescu în competiție'
        }
      ],
      videos: [
        {
          id: 'tudor-ionescu-stefan-v-1',
          type: 'video',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/tudor_ionescu/1.mp4`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/tudor_ionescu/1.jpg`,
          alt: 'Moment din antrenament'
        },
        {
          id: 'tudor-ionescu-stefan-v-2',
          type: 'video',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/tudor_ionescu/2.mp4`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/tudor_ionescu/1.jpg`,
          alt: 'Moment din antrenament'
        },
        {
          id: 'tudor-ionescu-stefan-v-3',
          type: 'video',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/tudor_ionescu/3.mp4`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/tudor_ionescu/1.jpg`,
          alt: 'Moment din antrenament'
        }
      ]
    }
  },
  {
    id: 'iacob-maxim',
    name: 'Iacob Maxim',
    imageSrc: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/iacob_maxim/1.jpg`,
    imageAlt: 'Iacob Maxim',
    club: 'ACS Kids Tâmpa Brașov',
    age: '15',
    sport: 'Badminton',
    dream:
      'Dincolo de propriile mele reușite, îmi doresc să las în urmă, în sport, condiții mai bune pentru generațiile viitoare. Vreau să fiu un exemplu de urmat pentru alții.',
    buttonText: 'Susține performanța lui Tudor',
    // Sport-specific data for achievements tab
    sportInfo: {
      type: 'Badminton',
      rankingCategories: [],
      achievementTypes: [
        { id: 'all', name: 'Toate' },
        { id: 'tournament', name: 'Competiții' },
        { id: 'special', name: 'Realizări speciale' }
      ]
    },
    achievements: [
      {
        id: 'maxim-iacob-cupa-romaniei-U19',
        title: 'Aur - Cupa României U19',
        date: '2025',
        place: 'LOCUL 1',
        category: 'Dublu',
        type: 'national-championship',
        organization: 'FRB',
        imageUrl: '/athletes/maxim-iacob/national-u13-u15-u17-2022-2024.jpg'
      },
      {
        id: 'maxim-iacob-national-u13-u15-u17-2022-2024',
        title: 'Campion Național la categoriile U13, U15, U17 (2022-2024)',
        date: '2024',
        place: 'LOCUL 1',
        category: 'Simplu, Dublu, Mixt',
        type: 'national-championship',
        organization: 'FRB',
        imageUrl: '/athletes/maxim-iacob/national-u13-u15-u17-2022-2024.jpg'
      },
      {
        id: 'maxim-iacob-national-u19-2024',
        title: 'Campion Național la U19 și vicecampion la simplu',
        date: '2024',
        place: 'LOCUL 1/2',
        category: 'Dublu, Simplu',
        type: 'national-championship',
        organization: 'FRB',
        imageUrl: '/athletes/maxim-iacob/national-u19-2024.jpg'
      },
      {
        id: 'maxim-iacob-european-u15-2024',
        title: 'Campionatul European U15, Suwalki, Polonia',
        date: '2024',
        place: 'LOCUL 5–8',
        category: 'Simplu, Mixt',
        type: 'european-championship',
        organization: 'Badminton Europe',
        imageUrl: '/athletes/maxim-iacob/european-u15-2024.jpg'
      },
      {
        id: 'maxim-iacob-balkan-u15-u17-2024',
        title: 'Campionatele Balcanice U15 și U17',
        date: '2024',
        place: '5 Medalii (3 aur, 1 argint, 1 bronz)',
        category: 'Simplu, Dublu, Mixt',
        type: 'balkan-championship',
        organization: 'Balkan Badminton Federation',
        imageUrl: '/athletes/maxim-iacob/balkan-u15-u17-2024.jpg'
      },
      {
        id: 'maxim-iacob-serbian-youth-international-mvp-2023-2024',
        title: 'MVP la Serbian Youth International, Novi Sad (2023-2024)',
        date: '2024',
        place: 'MVP',
        category: 'U15',
        type: 'international-tournament',
        organization: 'Serbian Badminton Federation',
        imageUrl: '/athletes/maxim-iacob/serbian-youth-mvp-2023-2024.jpg'
      },
      {
        id: 'maxim-iacob-team-europe-2025',
        title: 'Convocat în Team Europe U17/U19',
        date: '2025',
        place: 'Convocare',
        category: 'U17/U19',
        type: 'training-camp',
        organization: 'BWF',
        imageUrl: '/athletes/maxim-iacob/team-europe-2025.jpg'
      },
      {
        id: 'maxim-iacob-european-ranking-u17-2024',
        title: 'Clasament European U17',
        date: '2024 Martie',
        place: 'Locul 17 simplu / 24 mixt',
        category: 'U17',
        type: 'ranking',
        organization: 'Badminton Europe',
        imageUrl: '/athletes/maxim-iacob/european-ranking-u17-2024.jpg'
      },
      {
        id: 'maxim-iacob-international-tournaments-medals',
        title: 'Peste 20 medalii la turnee internaționale din 2022 până în 2024',
        date: '2024',
        place: '20+ Medalii',
        category: 'U15/U17',
        type: 'international-tournament',
        organization: 'Various',
        imageUrl: '/athletes/maxim-iacob/international-medals.jpg'
      }
    ],
    campaigns: [
      {
        id: 'iacob-maxim-c-1',
        amountRaised: 0,
        isRunning: true,
        createdAt: '2025-05-28',
        endDate: '2025-09-10', // YYYY-MM-DD
        objective: 'Participare la Victor Denmark Junior U17 (16-19 Octombrie)',
        needs: [
          { title: 'Transport (avion și tren)', amount: 560 },
          { title: 'Cazare 7 nopți', amount: 600 },
          { title: 'Mâncare', amount: 400 },
          { title: 'Taxă de participare', amount: 90 },
          { title: 'Ședință individuală de psihologie sportivă', amount: 60 }
        ]
      }
    ],
    media: {
      photos: [
        {
          id: 'iacob-maxim-1',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/iacob_maxim/1.jpg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/iacob_maxim/1.jpg`,
          alt: 'Iacob Maxim în competiție'
        },
        {
          id: 'iacob-maxim-2',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/iacob_maxim/2.jpg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/iacob_maxim/2.jpg`,
          alt: 'Iacob Maxim în competiție'
        },
        {
          id: 'iacob-maxim-3',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/iacob_maxim/3.jpg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/iacob_maxim/3.jpg`,
          alt: 'Iacob Maxim în competiție'
        },
        {
          id: 'iacob-maxim-4',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/iacob_maxim/4.jpg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/iacob_maxim/4.jpg`,
          alt: 'Iacob Maxim în competiție'
        },
        {
          id: 'iacob-maxim-5',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/iacob_maxim/5.jpg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/iacob_maxim/5.jpg`,
          alt: 'Iacob Maxim în competiție'
        },
        {
          id: 'iacob-maxim-6',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/iacob_maxim/6.jpg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/iacob_maxim/6.jpg`,
          alt: 'Iacob Maxim în competiție'
        },
        {
          id: 'iacob-maxim-7',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/iacob_maxim/7.jpg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/iacob_maxim/7.jpg`,
          alt: 'Iacob Maxim în competiție'
        },
        {
          id: 'iacob-maxim-8',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/iacob_maxim/8.jpg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/iacob_maxim/8.jpg`,
          alt: 'Iacob Maxim în competiție'
        }
      ],
      videos: [
        {
          id: 'iacob-maxim-v-1',
          type: 'video',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/iacob_maxim/1.mp4`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/iacob_maxim/3.jpg`,
          alt: 'Moment din antrenament'
        },
        {
          id: 'iacob-maxim-v-2',
          type: 'video',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/iacob_maxim/2.mp4`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/iacob_maxim/3.jpg`,
          alt: 'Moment din antrenament',
          title: 'Antrenament de badminton în panedmia din 2020'
        }
      ]
    }
  },
  {
    id: 'costache-andreea-elena',
    name: 'Costache Andreea',
    imageSrc: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/costache_elena_andreea/2.jpeg`,
    imageAlt: 'Costache Andreea',
    club: 'Club Sportiv Școlar Nr.6 - București',
    age: '15',
    sport: 'Badminton',
    dream:
      'Lângă mine, când voi reuși, cu siguranță va fi antrenoarea mea și sunt sigură că va fi un moment de fericire și împlinire a faptului că tot ce am făcut a fost bine. La scurt timp după, îi voi da un telefon mamei mele și îi voi spune: „Mulțumesc!”',
    buttonText: 'Susține performanța Andreei',
    // Sport-specific data for achievements tab
    sportInfo: {
      type: 'Badminton',
      rankingCategories: [],
      achievementTypes: []
    },
    achievements: [
      {
        id: 'costache-andreea-u16-international-csongrad-2024',
        title: 'U-16 International Tournament',
        date: '2024',
        place: 'LOCUL 5-8',
        category: 'Dublu mixt',
        type: 'international-tournament',
        organization: 'Hungarian Badminton Association',
        location: 'Cegléd, Ungaria',
        ageGroup: 'U15',
        imageUrl: '/athletes/costache-andreea/u16-international-csongrad-2024.jpg'
      },
      {
        id: 'costache-andreea-balkan-championships-2024',
        title: 'Campionatele Balcanice',
        date: '2024',
        place: 'LOCUL 5-8',
        category: 'Dublu mixt',
        type: 'international-tournament',
        organization: 'Balkan Badminton Association',
        location: 'Parvomay, Bulgaria',
        ageGroup: 'U17',
        imageUrl: '/athletes/costache-andreea/balkan-championships-2024.jpg'
      },
      {
        id: 'costache-andreea-national-u17-2024',
        title: 'Campionatul Național U17',
        date: '2024',
        place: 'LOCUL 2',
        category: 'Simplu',
        type: 'national-championship',
        organization: 'Federația Română de Badminton',
        location: 'Galați, România',
        ageGroup: 'U17',
        imageUrl: '/athletes/costache-andreea/national-u17-2024.jpg'
      },
      {
        id: 'costache-andreea-european-championships-2024',
        title: 'Campionatul European U15',
        date: '2024',
        place: 'LOCUL 5-8',
        category: 'Simplu',
        type: 'european-tournament',
        organization: 'Badminton Europe',
        location: 'Suwalki, Polonia',
        ageGroup: 'U15',
        imageUrl: '/athletes/costache-andreea/european-championships-2024.jpg'
      },
      {
        id: 'costache-andreea-national-u15-2024',
        title: 'Campionatul Național U15',
        date: '2024',
        place: 'LOCUL 1',
        category: 'Dublu',
        type: 'national-championship',
        organization: 'Federația Română de Badminton',
        location: 'Galați, România',
        ageGroup: 'U15',
        imageUrl: '/athletes/costache-andreea/national-u15-2024.jpg'
      },
      {
        id: 'costache-andreea-national-u15-2024-simplu',
        title: 'Campionatul Național U15',
        date: '2024',
        place: 'LOCUL 2',
        category: 'Simplu',
        type: 'national-championship',
        organization: 'Federația Română de Badminton',
        location: 'Galați, România',
        ageGroup: 'U15',
        imageUrl: '/athletes/costache-andreea/national-u15-2024-simplu.jpg'
      },
      {
        id: 'costache-andreea-serbian-youth-u15-2024',
        title: 'Serbian Youth International',
        date: '2024',
        place: 'LOCUL 2',
        category: 'Dublu mixt',
        type: 'international-tournament',
        organization: 'Badminton Association of Serbia',
        location: 'Novi Sad, Serbia',
        ageGroup: 'U15',
        imageUrl: '/athletes/costache-andreea/serbian-youth-u15-2024.jpg'
      },
      {
        id: 'costache-andreea-olimpiada-nationala-2024',
        title: 'Olimpiada Națională a Sportului Școlar',
        date: '2024',
        place: 'LOCUL 3',
        category: 'Simplu',
        type: 'national-tournament',
        organization: 'Ministerul Educației',
        location: 'Onești, România',
        ageGroup: 'gimnaziu',
        imageUrl: '/athletes/costache-andreea/olimpiada-nationala-2024.jpg'
      },
      {
        id: 'costache-andreea-cupa-romaniei-u17-2024',
        title: 'Cupa României U17',
        date: '2024',
        place: 'LOCUL 3',
        category: 'Dublu mixt',
        type: 'national-tournament',
        organization: 'Federația Română de Badminton',
        location: 'Galați, România',
        ageGroup: 'U17',
        imageUrl: '/athletes/costache-andreea/cupa-romaniei-u17-2024.jpg'
      },
      {
        id: 'costache-andreea-adria-youth-2024',
        title: 'Adria Youth International',
        date: '2024',
        place: 'LOCUL 3',
        category: 'Dublu mixt',
        type: 'international-tournament',
        organization: 'Croatian Badminton Association',
        location: 'Opatija, Croația',
        ageGroup: 'U15',
        imageUrl: '/athletes/costache-andreea/adria-youth-2024.jpg'
      }
    ],
    campaigns: [
      {
        id: 'costache-andreea-elena-c-1',
        amountRaised: 0,
        isRunning: true,
        createdAt: '2025-05-28',
        endDate: '2025-07-10', // YYYY-MM-DD
        objective: 'Sprijin pentru echipament',
        needs: [
          { title: '3 rachete badminton', amount: 750 },
          { title: '2 perechi de ghete', amount: 300 }
        ]
      }
    ],
    media: {
      photos: [
        {
          id: 'costache-andreea-elena-1',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/costache_elena_andreea/1.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/costache_elena_andreea/1.jpeg`,
          alt: 'Costache Andreea în competiție'
        },
        {
          id: 'costache-andreea-elena-2',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/costache_elena_andreea/2.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/costache_elena_andreea/2.jpeg`,
          alt: 'Costache Andreea în competiție'
        },
        {
          id: 'costache-andreea-elena-3',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/costache_elena_andreea/3.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/costache_elena_andreea/3.jpeg`,
          alt: 'Costache Andreea în competiție'
        },
        {
          id: 'costache-andreea-elena-4',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/costache_elena_andreea/4.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/costache_elena_andreea/4.jpeg`,
          alt: 'Costache Andreea în competiție'
        },
        {
          id: 'costache-andreea-elena-5',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/costache_elena_andreea/5.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/costache_elena_andreea/5.jpeg`,
          alt: 'Costache Andreea în competiție'
        },
        {
          id: 'costache-andreea-elena-6',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/costache_elena_andreea/6.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/costache_elena_andreea/6.jpeg`,
          alt: 'Costache Andreea în competiție'
        },
        {
          id: 'costache-andreea-elena-7',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/costache_elena_andreea/7.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/costache_elena_andreea/7.jpeg`,
          alt: 'Costache Andreea în competiție'
        },
        {
          id: 'costache-andreea-elena-8',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/costache_elena_andreea/8.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/costache_elena_andreea/8.jpeg`,
          alt: 'Costache Andreea în competiție'
        }
      ],
      videos: []
    }
  },
  {
    id: 'paul-mircea-popoaca',
    name: 'Paul și Mircea Popoacă',
    imageSrc: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/6.jpeg`,
    imageAlt: 'Paul și Mircea',
    club: 'Dinamo',
    age: '16',
    sport: 'Tennis',
    dream:
      'Ne dorim să devenim „dublul de aur al României”, să participăm la un turneu Grand Slam și să ne reprezentăm țara la competiții internaționale.',
    buttonText: 'Susține performanța lui Paul și Mircea',
    // Sport-specific data for achievements tab
    sportInfo: {
      type: 'tennis',
      hasIndividualPlayers: true,
      players: [
        {
          id: 'paul',
          name: 'Paul Popoacă',
          rankings: [
            { category: 'U18', value: 50 },
            { category: 'seniori', value: 113 }
          ]
        },
        {
          id: 'mircea',
          name: 'Mircea Popoacă',
          rankings: [
            { category: 'U18', value: 65 },
            { category: 'seniori', value: 202 }
          ]
        }
      ],
      rankingCategories: [
        { name: 'U18', value: 50, label: 'Paul - Clasament U18' },
        { name: 'seniori', value: 113, label: 'Paul - Clasament seniori' },
        { name: 'U18', value: 65, label: 'Mircea - Clasament U18' },
        { name: 'seniori', value: 202, label: 'Mircea - Clasament seniori' }
      ],
      achievementTypes: [
        { id: 'all', name: 'Toate' },
        { id: 'singles', name: 'Turnee simplu' },
        { id: 'doubles', name: 'Turnee dublu' }
      ]
    },
    // Achievements data
    achievements: [
      // Singles tournament results for Paul
      {
        id: 'paul-agronomia-2025',
        playerId: 'paul',
        title: 'Cupa Agronomia 2025',
        date: '2025 Aprilie',
        place: 'LOCUL II',
        category: '18 ani M',
        type: 'singles'
      },
      {
        id: 'paul-libra-2022',
        playerId: 'paul',
        title: 'Cupa LIBRA 2022',
        date: '2022 Aprilie',
        place: 'LOCUL II',
        category: '14 ani M',
        type: 'singles'
      },
      {
        id: 'paul-botcu-2022',
        playerId: 'paul',
        title: 'Memorialul « Ionuț Cătălin Botcu »',
        date: '2022 Iunie',
        place: 'LOCUL III',
        category: '16 ani M',
        type: 'singles'
      },
      {
        id: 'paul-gree-2024',
        playerId: 'paul',
        title: 'Cupa GREE by TENNIS ZONE',
        date: '2024 Aprilie',
        place: 'LOCUL II',
        category: '16 ani M',
        type: 'singles'
      },
      {
        id: 'paul-tch-2024',
        playerId: 'paul',
        title: 'Cupa TCH',
        date: '2024 Iulie',
        place: 'LOCUL II',
        category: '18 ani M',
        type: 'singles'
      },

      // Singles tournament results for Mircea
      {
        id: 'mircea-galaxy-2021',
        playerId: 'mircea',
        title: 'Cupa GALAXY',
        date: '2021 Iulie',
        place: 'LOCUL III',
        category: '14 ani M',
        type: 'singles'
      },
      {
        id: 'mircea-libra-2022',
        playerId: 'mircea',
        title: 'Cupa LIBRA 2022',
        date: '2022 Aprilie',
        place: 'LOCUL III',
        category: '14 ani M',
        type: 'singles'
      },
      {
        id: 'mircea-tennis-perf-2022',
        playerId: 'mircea',
        title: 'Trofeul TENNIS PERFORMANCE',
        date: '2022 Mai',
        place: 'LOCUL II',
        category: '14 ani M',
        type: 'singles'
      },
      {
        id: 'mircea-galaxy-2024',
        playerId: 'mircea',
        title: 'Cupa GALAXY',
        date: '2024 Ianuarie',
        place: 'LOCUL II',
        category: '16 ani M',
        type: 'singles'
      },

      // Doubles tournament results (shared)
      {
        id: 'doubles-elite-2022',
        playerId: 'both',
        title: 'Cupa ELITE',
        date: '2022 Iunie',
        place: 'LOCUL I',
        category: '14 ani M',
        type: 'doubles',
        isTeam: true
      },
      {
        id: 'doubles-croatia-2023',
        playerId: 'both',
        title: 'CHAMPIONS BOWL FINALS CROATIA',
        date: '2023 Septembrie',
        place: 'LOCUL II',
        category: '16 ani M',
        type: 'doubles',
        isTeam: true
      },
      {
        id: 'doubles-frt-2023',
        playerId: 'both',
        title: 'Campionatul National FRT',
        date: '2023 Decembrie',
        place: 'LOCUL III',
        category: '16 ani M',
        type: 'doubles',
        isTeam: true
      },
      {
        id: 'doubles-itf-2024',
        playerId: 'both',
        title: 'ITF J30 BUCUREȘTI',
        date: '2024 August',
        place: 'Sfert de finală',
        category: 'U18 M',
        type: 'doubles',
        isTeam: true
      },
      {
        id: 'doubles-tcb-2024',
        playerId: 'both',
        title: 'Trofeul TCB U18',
        date: '2024 Noiembrie',
        place: 'LOCUL II',
        category: '18 ani M',
        type: 'doubles',
        isTeam: true
      },
      {
        id: 'doubles-libra-2025',
        playerId: 'both',
        title: 'Cupa LIBRA',
        date: '2025 Ianuarie',
        place: 'LOCUL I',
        category: '18 ani M',
        type: 'doubles',
        isTeam: true
      }
    ],
    campaigns: [
      // insert new campaings on top, always
      // we check  like this if the campaing is expired: const isCampaignExpired = calculateCampaignDateNotExpired(athlete.campaigns[0])
      {
        id: 'paul-mircea',
        amountRaised: 0,
        isRunning: false,
        createdAt: '2025-04-08',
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
    ],
    media: {
      photos: [
        {
          id: 'pm-1',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/1.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/1.jpeg`,
          alt: 'Paul și Mircea jucând tenis',
          title: 'Turneu U18 București'
        },
        {
          id: 'pm-2',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/2.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/2.jpeg`,
          alt: 'Paul și Mircea jucând tenis',
          title: 'Turneu U18 București'
        },
        {
          id: 'pm-3',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/3.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/3.jpeg`,
          alt: 'Paul și Mircea jucând tenis',
          title: 'Turneu U18 București'
        },
        {
          id: 'pm-4',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/4.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/4.jpeg`,
          alt: 'Paul și Mircea jucând tenis',
          title: 'Turneu U18 București'
        },
        {
          id: 'pm-5',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/5.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/5.jpeg`,
          alt: 'Paul și Mircea jucând tenis',
          title: 'Turneu U18 București'
        },
        {
          id: 'pm-6',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/6.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/6.jpeg`,
          alt: 'Paul și Mircea jucând tenis',
          title: 'Turneu U18 București'
        },
        {
          id: 'pm-7',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/7.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/7.jpeg`,
          alt: 'Paul și Mircea jucând tenis',
          title: 'Turneu U18 București'
        },
        {
          id: 'pm-8',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/8.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/8.jpeg`,
          alt: 'Paul și Mircea jucând tenis',
          title: 'Turneu U18 București'
        }
      ],
      videos: [
        {
          id: 'pmv-1',
          type: 'video',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/paul-mircea/video_1.mp4`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/2.jpeg`,
          alt: 'Moment din turneul ITF J30, Subotica, Serbia',
          title: 'ITF J30, Subotica, Serbia',
          description: 'Moment din turneul din Serbia'
        },
        {
          id: 'pmv-2',
          type: 'video',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/paul-mircea/video_2.mp4`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/1.jpeg`,
          alt: 'Moment din turneul ITF J30, Subotica, Serbia',
          title: 'ITF J30, Subotica, Serbia',
          description: 'Moment din turneul din Serbia'
        },
        {
          id: 'pmv-3',
          type: 'video',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/paul-mircea/video_3.mp4`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/3.jpeg`,
          alt: 'Moment din turneul ITF J30, Subotica, Serbia',
          title: 'ITF J30, Subotica, Serbia',
          description: 'Moment din turneul din Serbia'
        },
        {
          id: 'pmv-4',
          type: 'video',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/paul-mircea/video_4.mp4`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/4.jpeg`,
          alt: 'Moment din turneul ITF J30, Subotica, Serbia',
          title: 'ITF J30, Subotica, Serbia',
          description: 'Moment din turneul din Serbia'
        }
      ]
    }
  },
  {
    id: 'remus-daicu-florin',
    name: 'Daicu Remus Florin',
    imageSrc: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/1.jpeg`,
    imageAlt: 'Remus Florin',
    club: 'Tornado Fight Gym',
    age: '18',
    sport: 'Kickboxing / MMA',
    dream:
      'Visez să reușesc, să ajung la un nivel cât mai înalt în sportul pe care-l practic. Vreau să fiu o motivație pentru cei care îmi vor auzi povestea carierei mele.',
    buttonText: 'Susține performanța lui Remus',
    // Sport-specific data for achievements tab
    sportInfo: {
      type: 'kickboxing',
      rankingCategories: [],
      achievementTypes: [
        { id: 'all', name: 'Toate' },
        { id: 'tournament', name: 'Competiții' },
        { id: 'special', name: 'Realizări speciale' }
      ]
    },
    // Achievements data for kickboxing
    achievements: [
      {
        id: 'remus-prietenie-2024',
        title: 'Cupa prieteniei',
        date: '2024 Martie',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-stefan-cel-mare-2024',
        title: 'Cupa Ștefan Cel Mare',
        date: '2024 Mai',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-vikingi-2024',
        title: 'Cupa Vikingilor Pașcani',
        date: '2024 Iulie',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-tomesti-2024',
        title: 'Competiție sportivă Tomești',
        date: '2024 Septembrie',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-tomesti-2023',
        title: 'Competiție sportivă Tomești',
        date: '2023 Octombrie',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-lespezi-2024',
        title: 'Competiție sportivă Lespezi',
        date: '2024 Aprilie',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-harlau-2023',
        title: 'Competiție sportivă Hârlău',
        date: '2023 August',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-vaslui-2023',
        title: 'Competiție sportivă Vaslui',
        date: '2023 Iunie',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-voievod-2023',
        title: 'Championship Voievod - R. Moldova',
        date: '2023 Noiembrie',
        category: 'Semi-Pro (65kg)',
        place: 'Participant',
        type: 'special',
        isSpecial: true,
        description: 'Două meciuri disputate la nivel Semi-Pro'
      },
      {
        id: 'remus-voievod-2024',
        title: 'Championship Voievod - R. Moldova',
        date: '2024 Noiembrie',
        place: 'Participant',
        category: 'Semi-Pro (65kg)',
        type: 'special',
        isSpecial: true,
        description: 'Două meciuri disputate la nivel Semi-Pro'
      }
    ],
    campaigns: [
      {
        id: 'remus-florin-c-1',
        amountRaised: 0,
        isRunning: true,
        createdAt: '2025-05-07',
        endDate: '2025-06-08', // YYYY-MM-DD
        objective: 'Sprijin pentru antrenamente, echipament și pregătire mentală',
        needs: [
          { title: 'Abonament 1 an pentru antrenamente', amount: 485 },
          { title: 'Echipament (mănuși)', amount: 165 },
          { title: 'Ședință individuală de psihologie sportivă', amount: 60 }
        ]
      }
    ],
    media: {
      photos: [
        {
          id: 'rm-1',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/1.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/1.jpeg`,
          alt: 'Remus Florin în ring'
        },
        {
          id: 'rm-2',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/2.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/2.jpeg`,
          alt: 'Remus Florin în ring'
        },
        {
          id: 'rm-3',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/3.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/3.jpeg`,
          alt: 'Remus Florin în ring'
        },
        {
          id: 'rm-4',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/4.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/4.jpeg`,
          alt: 'Remus Florin în ring'
        },
        {
          id: 'rm-5',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/5.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/5.jpeg`,
          alt: 'Remus Florin în ring'
        },
        {
          id: 'rm-6',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/6.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/6.jpeg`,
          alt: 'Remus Florin în ring'
        },
        {
          id: 'rm-7',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/7.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/7.jpeg`,
          alt: 'Remus Florin în ring'
        },
        {
          id: 'rm-8',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/8.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/8.jpeg`,
          alt: 'Remus Florin în ring'
        }
      ],
      videos: [
        {
          id: 'rmv-1',
          type: 'video',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/remus_florin/1.mp4`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/2.jpeg`,
          alt: 'Moment din antrenament'
          //   title: 'ITF J30, Subotica, Serbia',
          //   description: 'Moment din turneul din Serbia'
        },
        {
          id: 'rmv-2',
          type: 'video',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/remus_florin/2.mp4`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/2.jpeg`,
          alt: 'Moment din antrenament'
          //   title: 'ITF J30, Subotica, Serbia',
          //   description: 'Moment din turneul din Serbia'
        },
        {
          id: 'rmv-3',
          type: 'video',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/remus_florin/3.mp4`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/2.jpeg`,
          alt: 'Moment din antrenament'
          //   title: 'ITF J30, Subotica, Serbia',
          //   description: 'Moment din turneul din Serbia'
        },
        {
          id: 'rmv-4',
          type: 'video',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/remus_florin/4.mp4`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/2.jpeg`,
          alt: 'Moment din antrenament'
          //   title: 'ITF J30, Subotica, Serbia',
          //   description: 'Moment din turneul din Serbia'
        },
        {
          id: 'rmv-5',
          type: 'video',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/remus_florin/5.mp4`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/2.jpeg`,
          alt: 'Moment din antrenament'
          //   title: 'ITF J30, Subotica, Serbia',
          //   description: 'Moment din turneul din Serbia'
        },
        {
          id: 'rmv-6',
          type: 'video',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/remus_florin/6.mp4`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/2.jpeg`,
          alt: 'Moment din antrenament'
          //   title: 'ITF J30, Subotica, Serbia',
          //   description: 'Moment din turneul din Serbia'
        },
        {
          id: 'rmv-7',
          type: 'video',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/remus_florin/7.mp4`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/2.jpeg`,
          alt: 'Moment din antrenament'
          //   title: 'ITF J30, Subotica, Serbia',
          //   description: 'Moment din turneul din Serbia'
        }
      ]
    }
  },
  {
    id: 'bianca-bordeianu',
    name: 'Bianca Bordeianu',
    imageSrc: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/bianca_bordeianu/2.jpeg`,
    imageAlt: 'Bianca Bordeianu',
    club: 'Tornado Fight Gym',
    age: '17',
    sport: 'Kickboxing',
    dream:
      'Motivația mea cea mai mare este să îmi dovedesc mie că pot ajunge unde îmi doresc. Îmi doresc să arăt lumii care mă subestimează că eu voi reuși să am o carieră în acest sport deși ei nu cred în mine. ',
    buttonText: 'Susține performanța Biancăi',
    // Sport-specific data for achievements tab
    sportInfo: {
      type: 'kickboxing',
      rankingCategories: [],
      achievementTypes: [{ id: 'tournament', name: 'Competiții' }]
    },
    // Achievements data for kickboxing
    achievements: [
      {
        id: 'bianca-asalt-final-2025',
        title: 'Gala „Asalt final"',
        date: '2025 Aprilie',
        place: 'LOCUL 1',
        category: 'Profesionist',
        type: 'tournament'
      },
      {
        id: 'bianca-fea-championship-2025',
        title: 'FEA Championship',
        date: '2025 Martie',
        place: 'LOCUL 2',
        category: 'Profesionist',
        type: 'tournament'
      },
      {
        id: 'bianca-stefan-cel-mare-5',
        title: 'Cupa „Ștefan cel Mare" ediția 5',
        date: '2025 Februarie', // No specific date provided
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      },
      {
        id: 'bianca-vikingi-2025',
        title: 'Cupa Vikingilor 2025',
        date: '2025 Februarie',
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      },
      {
        id: 'bianca-vikingi-2024',
        title: 'Cupa Vikingilor 2024',
        date: '2024 Februarie',
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      },
      {
        id: 'bianca-stefan-cel-mare-4',
        title: 'Cupa „Ștefan cel Mare" ediția 4',
        date: '2024 Noiembrie',
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      },
      {
        id: 'bianca-turneul-campionilor-2023',
        title: 'Turneul campionilor',
        date: '2023 Iunie',
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      },
      {
        id: 'bianca-scorpions-2023',
        title: 'Cupa Scorpions barlad',
        date: '2023 Aprilie',
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      },
      {
        id: 'bianca-scorpions-2024',
        title: 'Cupa Scorpions Bârlad 2024',
        date: '2024 Aprilie', // No specific date provided
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      },
      {
        id: 'bianca-prieteniei-2023',
        title: 'Cupa prieteniei',
        date: '2023 Noiembrie',
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      }
    ],
    campaigns: [
      {
        id: 'bianca-bordeianu-c-1',
        isUrgent: false,
        amountRaised: 0,
        isRunning: true,
        createdAt: '2025-05-14',
        endDate: '2025-06-14', // YYYY-MM-DD
        objective: 'Sprijin pentru antrenamente, echipament și pregătire mentală',
        needs: [
          { title: 'Abonament 1 an pentru antrenamente', amount: 485 },
          { title: 'Echipament (mănuși)', amount: 165, type: 'urgent' },
          { title: 'Ședință individuală de psihologie sportivă', amount: 60 }
        ]
      }
    ],
    media: {
      photos: [
        {
          id: 'bb-1',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/bianca_bordeianu/1.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/bianca_bordeianu/1.jpeg`,
          alt: 'Bianca în ring'
        },
        {
          id: 'bb-2',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/bianca_bordeianu/2.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/bianca_bordeianu/2.jpeg`,
          alt: 'Bianca în ring'
        },
        {
          id: 'bb-3',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/bianca_bordeianu/3.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/bianca_bordeianu/3.jpeg`,
          alt: 'Bianca în ring'
        },
        {
          id: 'bb-4',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/bianca_bordeianu/4.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/bianca_bordeianu/4.jpeg`,
          alt: 'Bianca în ring'
        },
        {
          id: 'bb-5',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/bianca_bordeianu/5.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/bianca_bordeianu/5.jpeg`,
          alt: 'Bianca în ring'
        },
        {
          id: 'bb-6',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/bianca_bordeianu/6.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/bianca_bordeianu/6.jpeg`,
          alt: 'Bianca în ring'
        },
        {
          id: 'bb-7',
          type: 'image',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/bianca_bordeianu/7.jpeg`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/bianca_bordeianu/7.jpeg`,
          alt: 'Bianca în ring'
        }
      ],
      videos: [
        {
          id: 'bbv-1',
          type: 'video',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/bianca_bordeianu/1.mp4`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/bianca_bordeianu/1.jpeg`,
          alt: 'Moment din antrenament'
        },
        {
          id: 'bbv-2',
          type: 'video',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/bianca_bordeianu/2.mp4`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/bianca_bordeianu/1.jpeg`,
          alt: 'Moment din antrenament'
        },
        {
          id: 'bbv-3',
          type: 'video',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/bianca_bordeianu/3.mp4`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/bianca_bordeianu/1.jpeg`,
          alt: 'Moment din antrenament'
        },
        {
          id: 'bbv-4',
          type: 'video',
          src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/bianca_bordeianu/4.mp4`,
          thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/bianca_bordeianu/1.jpeg`,
          alt: 'Moment din antrenament'
        }
      ]
    }
  }
]

// Function to get athlete media data by ID
export const getAthleteMediaById = (athleteId: string) => {
  const athlete = ACTIVE_ATHLETES.find((athlete) => athlete.id === athleteId)

  if (!athlete) {
    // Default empty values if athlete not found
    return {
      photos: [] as MediaItem[],
      videos: [] as MediaItem[],
      name: '',
      instagramHandle: 'athletepath.pro' // Default Instagram handle
    }
  }

  // Return structured media data for the athlete
  return {
    photos: athlete.media?.photos || [],
    videos: athlete.media?.videos || [],
    name: athlete.name
  }
}

// Function to get campaign by ID
export const getCampaignById = (campaignId: string) => {
  for (const athlete of ACTIVE_ATHLETES) {
    const campaign = athlete.campaigns.find((c) => c.id === campaignId && c.isRunning === true)

    if (campaign) {
      return {
        ...campaign,
        athleteName: athlete.name,
        athleteId: athlete.id,
        athleteSport: athlete.sport,
        athleteClub: athlete.club,
        athleteAge: athlete.age,
        athleteImageSrc: athlete.imageSrc,
        athleteImageAlt: athlete.imageAlt,
        dream: athlete.dream
      }
    }
  }

  return null
}

// Function to get all active campaigns
export const getAllActiveCampaigns = () => {
  const activeCampaigns = []

  for (const athlete of ACTIVE_ATHLETES) {
    const runningCampaigns = athlete.campaigns
      .filter((campaign) => campaign.isRunning)
      .map((campaign) => ({
        ...campaign,
        athleteName: athlete.name,
        athleteId: athlete.id,
        athleteSport: athlete.sport,
        athleteClub: athlete.club,
        athleteAge: athlete.age,
        athleteImageSrc: athlete.imageSrc,
        athleteImageAlt: athlete.imageAlt,
        dream: athlete.dream
      }))

    activeCampaigns.push(...runningCampaigns)
  }

  return activeCampaigns
}

// Function to get athlete by ID
export const getAthleteById = (athleteId: string) => {
  return ACTIVE_ATHLETES.find((athlete) => athlete.id === athleteId) || null
}
