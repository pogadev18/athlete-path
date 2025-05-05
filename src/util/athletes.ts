import { env } from '@/env'

import type { AthleteStoryData } from '@/app/athletes/[id]/campaigns/components/campaign-story-content'
import type { MediaItem } from '@/components/campaign/media'

// Example story data for Paul and Mircea
export const PAUL_MIRCEA_STORY: AthleteStoryData = {
  id: 'paul-mircea',
  name: 'Paul și Mircea',
  title: 'Cum transformi joaca în performanță? Povestea lui Paul și Mircea',
  sections: [
    {
      title: 'Doi frați, o singură pasiune',
      content: [
        {
          type: 'paragraph',
          text: 'Când Paul și Mircea au intrat prima dată pe terenul de tenis, nici nu împliniseră încă trei ani. Părinții lor, pasionați de sport, îi luau deseori pe teren, iar cei doi frați alergau în jurul fileului și priveau fascinați mingile care zburau peste teren. Primul lor antrenor, Cristi Bănică, i-a remarcat imediat și le-a propus părinților să formeze o grupă de „pitici".'
        },
        {
          type: 'quote',
          text: 'La început eram cam bezmetici pe teren, vă dați seama, patru-cinci copii de trei ani coordonați de un antrenor. Făceam multe jocuri de coordonare și mișcare. La trei ani nu era tenis, era joacă și acomodare cu mediul. Dar ne-a plăcut.',
          author: 'Paul'
        },
        {
          type: 'paragraph',
          text: 'Mircea păstrează și astăzi aceeași bucurie a jocului de atunci: **„Încă mă joc cu mingea în fiecare zi și mă bucur enorm de asta!"**'
        },
        {
          type: 'divider'
        }
      ]
    },
    {
      title: 'Drumul spre performanță și alegerile conștiente',
      content: [
        {
          type: 'paragraph',
          text: 'În spatele acestei bucurii constante se ascunde un drum plin de sacrificii și disciplină. Paul și Mircea au înțeles repede că, pentru a atinge performanța, este nevoie de alegeri conștiente.'
        },
        {
          type: 'quote',
          text: 'Când faci sport de performanță, viața ta e împărțită între școală și antrenamente sau turnee. Nu prea mai este timp pentru altceva – petreceri, ieșiri în oraș, nimic. Ocazional mai ieșim cu prietenii la un film sau la fotbal, în weekendurile când nu avem turnee.',
          author: 'Mircea'
        },
        {
          type: 'highlight',
          text: 'Paul nu privește aceste lucruri ca pe sacrificii, ci ca pe alegeri asumate: „Prietenii noștri aleg să meargă în club, noi alegem să ne culcăm devreme pentru a fi odihniți a doua zi. Nu e cu supărare, e alegerea noastră."'
        },
        {
          type: 'paragraph',
          text: '**„Dacă suntem obosiți, nu facem față pe teren a doua zi și asta e și mai supărător."**'
        },
        {
          type: 'paragraph',
          text: 'Chiar și alegerile mici contează mult. **„Alegem să bem doar apă. Normal că ne plac sucurile, sunt dulci, bune. Dar dacă începi să bei Fanta sau Cola, e greu să te oprești. Deci alegi apa. E o alegere conștientă"**, povestește Mircea.'
        },
        {
          type: 'divider'
        }
      ]
    },
    {
      title: 'Lecții despre perseverență',
      content: [
        {
          type: 'paragraph',
          text: 'Paul recunoaște că tenisul i-a oferit o perspectivă sănătoasă asupra eșecului:'
        },
        {
          type: 'quote',
          text: 'La tenis am învățat că nu e o dramă să pierzi sau să greșești. Întotdeauna există a doua șansă – ai greșit primul serviciu, e ok, mai ai unul la dispoziție.',
          author: 'Paul'
        },
        {
          type: 'paragraph',
          text: 'Pentru Mircea, presiunea cea mai mare vine din interior:'
        },
        {
          type: 'quote',
          text: 'Când sunt pe teren, mă simt liber. Dar mă și enervez repede, cam ca Medvedev. E o luptă continuă cu emoțiile mele.',
          author: 'Mircea'
        },
        {
          type: 'paragraph',
          text: 'În momentele dificile, frații își amintesc că nu sunt singuri. Mircea povestește cu emoție despre un moment dificil când antrenoarea lui, Lia Ungur, l-a susținut necondiționat:'
        },
        {
          type: 'highlight',
          text: '„N-o să te las la greu, Mircea! Reușim împreună!"'
        },
        {
          type: 'paragraph',
          text: 'Paul completează: **"Oricât de mici ar fi reușitele, vreau să le împărtășesc cu echipa mea – familia, antrenorii și toți cei care ne susțin."**'
        },
        {
          type: 'divider'
        }
      ]
    },
    {
      title: 'Drumul spre visuri mari începe acum',
      content: [
        {
          type: 'paragraph',
          text: 'Paul își dorește să reprezinte România în competițiile internaționale. Pentru el, tenisul înseamnă lecții de viață, maturizare și perseverență.'
        },
        {
          type: 'highlight',
          text: 'Mircea visează ca peste câțiva ani să formeze alături de Paul „dublul de aur" al României: „Frații Bryan made in RO", spune el râzând.'
        },
        {
          type: 'paragraph',
          text: 'Dar până acolo știe că trebuie să-și gestioneze emoțiile și să-și păstreze concentrarea pe fiecare punct jucat. **„Victoria nu este obiectivul meu principal, pentru că nu e ceva ce pot controla mereu. În schimb, îmi propun să rămân calm și să-mi controlez emoțiile și sunt fericit să spun la finalul unui meci important: «Am reușit!» "**'
        }
      ]
    }
  ]
}

export const ACTIVE_ATHLETES = [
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
    campaigns: [
      {
        id: 'paul-mircea',
        amountRaised: 0,
        isRunning: true,
        createdAt: '2024-04-08',
        endDate: '2025-05-18', // YYYY-MM-DD
        objective: 'Particiare turneu Republica Moldova J30 (19 Mai - 23 Mai 2025)',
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
    id: 'remus-florin',
    name: 'Daicu Remus Florin',
    imageSrc: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/remus_florin/1.jpeg`,
    imageAlt: 'Remus Florin',
    club: 'Tornado Fight Gym',
    age: '18',
    sport: 'Kickboxing / MMA',
    dream:
      'Visez să reușesc, să ajung la un nivel cât mai înalt în sportul pe care-l practic. Vreau să fiu o motivație pentru cei care îmi vor auzi povestea carierei mele.',
    buttonText: 'Susține performanța lui Remus',
    campaigns: [
      {
        id: 'remus-1',
        amountRaised: 0,
        isRunning: true,
        createdAt: '2024-05-15',
        endDate: '2025-06-15', // YYYY-MM-DD
        objective: 'Abonament la club pentru 1 an și echipament sportiv',
        needs: [
          { title: 'Abonament 1 an pentru antrenamente la club', amount: 485 },
          { title: 'Echipament sportiv (mănuși)', amount: 165 }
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
  }
]

// Function to get athlete media data by ID
export const getAthleteMediaById = (athleteId: string) => {
  const athlete = ACTIVE_ATHLETES.find((athlete) => athlete.id === athleteId)
  console.log('athlete', athlete)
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
