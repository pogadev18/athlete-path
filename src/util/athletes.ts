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

export const REMUS_DAICU_STORY: AthleteStoryData = {
  id: 'remus-daicu-florin',
  name: 'Daicu Remus Florin',
  title: 'Lupta cu destinul și drumul către succes',
  sections: [
    {
      title: 'O accidentare care schimbă totul',
      content: [
        {
          type: 'paragraph',
          text: 'Remus avea doar câteva luni de MMA când a urcat în ring pentru primul său meci. În loc să fie momentul triumfului, a fost începutul celei mai mari provocări din viața lui. O accidentare gravă, o claviculă fracturată – un eveniment care pentru mulți ar fi fost sfârșitul drumului în sport.'
        },
        {
          type: 'paragraph',
          text: 'Dar pentru Remus, acel moment dificil a fost începutul visului său adevărat:'
        },
        {
          type: 'quote',
          text: 'În seara aceea, în ciuda durerii, s-a aprins flacăra în mine. Din clipa aceea, am știut că vreau asta mai mult decât orice altceva.',
          author: 'Remus'
        },
        {
          type: 'divider'
        }
      ]
    },
    {
      title: 'Puterea de a merge mai departe',
      content: [
        {
          type: 'paragraph',
          text: 'Remus a înțeles rapid că sportul pe care îl alesese – kickboxing-ul – nu este doar despre forță fizică, ci mai ales despre forță mentală. El și-a construit o mentalitate solidă, bazată pe un adevăr simplu și puternic:'
        },
        {
          type: 'quote',
          text: 'Totul ține de psihic. Nimic din exterior nu îți poate afecta interiorul dacă tu nu permiți asta.',
          author: 'Remus'
        },
        {
          type: 'highlight',
          text: 'A trebuit să facă sacrificii mari pentru visul lui: prieteni, familie, timp liber și chiar unele plăceri simple ale vieții de zi cu zi, cum ar fi ieșirile sau mâncarea preferată. Însă Remus nu vede aceste renunțări ca sacrificii, ci ca decizii necesare pe drumul către performanță.'
        },
        {
          type: 'quote',
          text: 'Prieteni, frați, părinți, școală, fast-food, sucuri – toate aceste lucruri au trebuit puse pe plan secund pentru visul meu.',
          author: 'Remus'
        }
      ]
    },
    {
      title: 'Învață din eșec, respectă adversarul',
      content: [
        {
          type: 'paragraph',
          text: 'El a învățat devreme că înfrângerea nu înseamnă sfârșit, ci o lecție importantă. El spune:'
        },
        {
          type: 'quote',
          text: 'Respectul e cea mai frumoasă lecție pe care mi-a oferit-o sportul. Majoritatea prietenilor mei mi-au fost adversari cândva.',
          author: 'Remus'
        },
        {
          type: 'paragraph',
          text: 'Aceste cuvinte reflectă maturitatea și înțelepciunea unui tânăr care a înțeles profund ce înseamnă sportul dincolo de lupta propriu-zisă.'
        },
        {
          type: 'divider'
        }
      ]
    },
    {
      title: 'Visuri care inspiră',
      content: [
        {
          type: 'paragraph',
          text: 'Remus visează cu ochii deschiși la succesul pe care îl poate atinge într-o zi. Se vede deja spunând cu lacrimi de fericire în ochi: „Am reușit!”, având alături iubita sa și amintindu-și fiecare obstacol depășit împreună.'
        },
        {
          type: 'highlight',
          text: 'Când privește spre sportivii pe care îi admiră, Remus nu se întreabă cum să obțină faima, ci cum să devină mai înțelept și să-și păstreze dorința de succes mereu aprinsă.'
        }
      ]
    },
    {
      title: 'Mai puternic decât obstacolele',
      content: [
        {
          type: 'paragraph',
          text: 'Pentru Remus, obstacolele nu sunt o piedică, ci oportunitatea de a deveni mai puternic. Mesajul lui pentru cei care cred că obstacolele sunt prea mari este simplu și direct:'
        },
        {
          type: 'quote',
          text: 'Crede în tine! Totul ține de tine, nimeni nu va veni să te salveze.',
          author: 'Remus'
        },
        {
          type: 'paragraph',
          text: 'El își dorește să lase în urma lui mai mult decât reușitele personale - vrea să inspire dorința de a reuși și să devină o motivație vie pentru cei care îi vor afla povestea.'
        }
      ]
    },
    {
      title: 'Susține-l pe Remus în drumul spre visul său',
      content: [
        {
          type: 'paragraph',
          text: 'Astăzi, Remus are nevoie de susținerea ta pentru a-și continua drumul spre performanță. El vrea să îți arate cât de mult contează implicarea fiecărui susținător, oferindu-ți acces la antrenamentele sale, progresul pregătirilor și momentele care îi marchează viața de sportiv.'
        },
        {
          type: 'paragraph',
          text: 'Contribuie la cariera lui Remus și fii parte din povestea unui luptător adevărat!'
        },
        {
          type: 'paragraph',
          text: 'Împreună putem transforma visurile în realitate.'
        }
      ]
    }
  ]
}

export const BIANCA_BORDEIAU_STORY: AthleteStoryData = {
  id: 'bianca-bordeianu',
  name: 'Bianca Bordeianu',
  title: 'Nimic nu e imposibil dacă ai curajul să lupți',
  sections: [
    {
      title: 'Primul meci – o lecție de curaj',
      content: [
        {
          type: 'quote',
          text: 'Aș dori să le arăt tuturor primul meu meci, deoarece nimeni nu știe cât curaj și câte emoții am avut eu în acel moment. Atunci am realizat că acolo e locul meu și că asta îmi doresc să fac pe viitor.',
          author: 'Bianca'
        },
        {
          type: 'paragraph',
          text: 'La doar 17 ani, Bianca practică kickboxing de peste patru ani și jumătate. În primul ei meci a descoperit nu doar sportul, ci și cine este ea cu adevărat – o luptătoare autentică, determinată și curajoasă.'
        },
        {
          type: 'divider'
        }
      ]
    },
    {
      title: 'Realitatea vieții de sportiv',
      content: [
        {
          type: 'paragraph',
          text: 'În fiecare zi, Bianca face sacrificii mari pentru visul său:'
        },
        {
          type: 'quote',
          text: 'Deși pare simplu, viața de atlet implică disciplină, sacrificii, oboseală, muncă și dedicare.',
          author: 'Bianca'
        },
        {
          type: 'highlight',
          text: 'Ea a înțeles că drumul către succes înseamnă să renunți la multe dintre lucrurile simple ale vieții adolescente, dar vede aceste alegeri ca fiind firești pentru cineva care vrea cu adevărat să reușească.'
        }
      ]
    },
    {
      title: 'Curajul în fața obstacolelor',
      content: [
        {
          type: 'paragraph',
          text: 'Kickboxing-ul nu i-a oferit Biancăi doar victorii sportive, ci lecții fundamentale despre viață și perseverență:'
        },
        {
          type: 'quote',
          text: 'Cea mai frumoasă lecție din kickboxing a fost că nimic nu este imposibil dacă ai curajul să lupți și să crezi în tine.',
          author: 'Bianca'
        },
        {
          type: 'paragraph',
          text: 'Când obstacolele par prea mari, Bianca știe că singura soluție este să lupte mai departe:'
        },
        {
          type: 'quote',
          text: 'Le-aș spune tuturor că și eu am simțit că e prea greu, dar am continuat să lupt. Oricine poate trece peste obstacole dacă nu renunță.',
          author: 'Bianca'
        },
        {
          type: 'divider'
        }
      ]
    },
    {
      title: 'Comunitatea care schimbă totul',
      content: [
        {
          type: 'paragraph',
          text: 'Bianca știe că având oameni care cred în tine, fiecare pas devine mai ușor:'
        },
        {
          type: 'quote',
          text: 'Dacă aș fi avut mereu alături oameni care să mă susțină și să mă încurajeze, drumul meu ar fi fost foarte diferit. Aș simți că nu sunt singură în momentele grele.',
          author: 'Bianca'
        },
        {
          type: 'paragraph',
          text: 'Ea își dorește să-i implice pe susținători prin postări autentice din antrenamente, competiții și momente importante din viața sa.'
        }
      ]
    },
    {
      title: 'Inspirație și curaj',
      content: [
        {
          type: 'paragraph',
          text: 'Dincolo de orice victorie personală, Bianca își dorește să lase ceva valoros în urma ei:'
        },
        {
          type: 'quote',
          text: 'Îmi doresc cel mai mult să las în urmă curajul de a lupta pentru visurile tale, indiferent cât de imposibile par.',
          author: 'Bianca'
        }
      ]
    },
    {
      title: 'Susține-o pe Bianca în drumul spre visul său',
      content: [
        {
          type: 'paragraph',
          text: 'Astăzi, Bianca are nevoie de sprijinul tău pentru a merge la următorul nivel. Susținerea ta o poate ajuta să participe la următoarele competiții importante și să-și îndeplinească visul.'
        },
        {
          type: 'paragraph',
          text: 'Contribuie la campania Biancăi printr-o și fii parte din povestea ei. Fii parte din călătoria ei spre curaj, perseverență și împlinire.'
        },
        {
          type: 'paragraph',
          text: 'Împreună putem demonstra că nimic nu e imposibil atunci când ai curaj și susținere!'
        }
      ]
    }
  ]
}

export const ACTIVE_ATHLETES = [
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
        date: 'Martie 2024',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-stefan-cel-mare-2024',
        title: 'Cupa Ștefan Cel Mare',
        date: 'Mai 2024',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-vikingi-2024',
        title: 'Cupa Vikingilor Pașcani',
        date: 'Iulie 2024',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-tomesti-2024',
        title: 'Competiție sportivă Tomești',
        date: 'Septembrie 2024',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-tomesti-2023',
        title: 'Competiție sportivă Tomești',
        date: 'Octombrie 2023',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-lespezi-2024',
        title: 'Competiție sportivă Lespezi',
        date: 'Aprilie 2024',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-harlau-2023',
        title: 'Competiție sportivă Hârlău',
        date: 'August 2023',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-vaslui-2023',
        title: 'Competiție sportivă Vaslui',
        date: 'Iunie 2023',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-voievod-2023',
        title: 'Championship Voievod - R. Moldova',
        date: 'Noiembrie 2023',
        place: 'Participant',
        category: 'Semi-Pro (65kg)',
        type: 'special',
        isSpecial: true,
        description: 'Două meciuri disputate la nivel Semi-Pro'
      },
      {
        id: 'remus-voievod-2024',
        title: 'Championship Voievod - R. Moldova',
        date: 'Noiembrie 2024',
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
        date: 'Aprilie 2025',
        place: 'LOCUL 1',
        category: 'Profesionist',
        type: 'tournament'
      },
      {
        id: 'bianca-fea-championship-2025',
        title: 'FEA Championship',
        date: 'Martie 2025',
        place: 'LOCUL 2',
        category: 'Profesionist',
        type: 'tournament'
      },
      {
        id: 'bianca-stefan-cel-mare-5',
        title: 'Cupa „Ștefan cel Mare" ediția 5',
        date: 'Februarie 2025', // No specific date provided
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      },
      {
        id: 'bianca-vikingi-2025',
        title: 'Cupa Vikingilor 2025',
        date: 'Februarie 2025',
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      },
      {
        id: 'bianca-vikingi-2024',
        title: 'Cupa Vikingilor 2024',
        date: 'Februarie 2024',
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      },
      {
        id: 'bianca-stefan-cel-mare-4',
        title: 'Cupa „Ștefan cel Mare" ediția 4',
        date: 'Noiembrie 2024',
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      },
      {
        id: 'bianca-turneul-campionilor-2023',
        title: 'Turneul campionilor',
        date: 'Iunie 2023',
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      },
      {
        id: 'bianca-scorpions-2023',
        title: 'Cupa Scorpions barlad',
        date: 'Aprilie 2023',
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      },
      {
        id: 'bianca-scorpions-2024',
        title: 'Cupa Scorpions Bârlad 2024',
        date: 'Aprilie 2024', // No specific date provided
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      },
      {
        id: 'bianca-prieteniei-2023',
        title: 'Cupa prieteniei',
        date: 'Noiembrie 2023',
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      }
    ],
    campaigns: [
      {
        id: 'bianca-bordeianu-c-1',
        amountRaised: 0,
        isRunning: true,
        createdAt: '2025-05-14',
        endDate: '2025-06-14', // YYYY-MM-DD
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
        date: 'Aprilie 2025',
        place: 'LOCUL II',
        category: '18 ani M',
        type: 'singles'
      },
      {
        id: 'paul-libra-2022',
        playerId: 'paul',
        title: 'Cupa LIBRA 2022',
        date: 'Aprilie 2022',
        place: 'LOCUL II',
        category: '14 ani M',
        type: 'singles'
      },
      {
        id: 'paul-botcu-2022',
        playerId: 'paul',
        title: 'Memorialul « Ionuț Cătălin Botcu »',
        date: 'Iunie 2022',
        place: 'LOCUL III',
        category: '16 ani M',
        type: 'singles'
      },
      {
        id: 'paul-gree-2024',
        playerId: 'paul',
        title: 'Cupa GREE by TENNIS ZONE',
        date: 'Aprilie 2024',
        place: 'LOCUL II',
        category: '16 ani M',
        type: 'singles'
      },
      {
        id: 'paul-tch-2024',
        playerId: 'paul',
        title: 'Cupa TCH',
        date: 'Iulie 2024',
        place: 'LOCUL II',
        category: '18 ani M',
        type: 'singles'
      },

      // Singles tournament results for Mircea
      {
        id: 'mircea-galaxy-2021',
        playerId: 'mircea',
        title: 'Cupa GALAXY',
        date: 'Iulie 2021',
        place: 'LOCUL III',
        category: '14 ani M',
        type: 'singles'
      },
      {
        id: 'mircea-libra-2022',
        playerId: 'mircea',
        title: 'Cupa LIBRA 2022',
        date: 'Aprilie 2022',
        place: 'LOCUL III',
        category: '14 ani M',
        type: 'singles'
      },
      {
        id: 'mircea-tennis-perf-2022',
        playerId: 'mircea',
        title: 'Trofeul TENNIS PERFORMANCE',
        date: 'Mai 2022',
        place: 'LOCUL II',
        category: '14 ani M',
        type: 'singles'
      },
      {
        id: 'mircea-galaxy-2024',
        playerId: 'mircea',
        title: 'Cupa GALAXY',
        date: 'Ianuarie 2024',
        place: 'LOCUL II',
        category: '16 ani M',
        type: 'singles'
      },

      // Doubles tournament results (shared)
      {
        id: 'doubles-elite-2022',
        playerId: 'both',
        title: 'Cupa ELITE',
        date: 'Iunie 2022',
        place: 'LOCUL I',
        category: '14 ani M',
        type: 'doubles',
        isTeam: true
      },
      {
        id: 'doubles-croatia-2023',
        playerId: 'both',
        title: 'CHAMPIONS BOWL FINALS CROATIA',
        date: 'Septembrie 2023',
        place: 'LOCUL II',
        category: '16 ani M',
        type: 'doubles',
        isTeam: true
      },
      {
        id: 'doubles-frt-2023',
        playerId: 'both',
        title: 'Campionatul National FRT',
        date: 'Decembrie 2023',
        place: 'LOCUL III',
        category: '16 ani M',
        type: 'doubles',
        isTeam: true
      },
      {
        id: 'doubles-itf-2024',
        playerId: 'both',
        title: 'ITF J30 BUCUREȘTI',
        date: 'August 2024',
        place: 'Sfert de finală',
        category: 'U18 M',
        type: 'doubles',
        isTeam: true
      },
      {
        id: 'doubles-tcb-2024',
        playerId: 'both',
        title: 'Trofeul TCB U18',
        date: 'Noiembrie 2024',
        place: 'LOCUL II',
        category: '18 ani M',
        type: 'doubles',
        isTeam: true
      },
      {
        id: 'doubles-libra-2025',
        playerId: 'both',
        title: 'Cupa LIBRA',
        date: 'Ianuarie 2025',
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
        date: 'Martie 2024',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-stefan-cel-mare-2024',
        title: 'Cupa Ștefan Cel Mare',
        date: 'Mai 2024',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-vikingi-2024',
        title: 'Cupa Vikingilor Pașcani',
        date: 'Iulie 2024',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-tomesti-2024',
        title: 'Competiție sportivă Tomești',
        date: 'Septembrie 2024',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-tomesti-2023',
        title: 'Competiție sportivă Tomești',
        date: 'Octombrie 2023',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-lespezi-2024',
        title: 'Competiție sportivă Lespezi',
        date: 'Aprilie 2024',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-harlau-2023',
        title: 'Competiție sportivă Hârlău',
        date: 'August 2023',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-vaslui-2023',
        title: 'Competiție sportivă Vaslui',
        date: 'Iunie 2023',
        place: 'LOCUL I',
        category: 'Senior (61kg)',
        type: 'tournament'
      },
      {
        id: 'remus-voievod-2023',
        title: 'Championship Voievod - R. Moldova',
        date: 'Noiembrie 2023',
        place: 'Participant',
        category: 'Semi-Pro (65kg)',
        type: 'special',
        isSpecial: true,
        description: 'Două meciuri disputate la nivel Semi-Pro'
      },
      {
        id: 'remus-voievod-2024',
        title: 'Championship Voievod - R. Moldova',
        date: 'Noiembrie 2024',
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
        date: 'Aprilie 2025',
        place: 'LOCUL 1',
        category: 'Profesionist',
        type: 'tournament'
      },
      {
        id: 'bianca-fea-championship-2025',
        title: 'FEA Championship',
        date: 'Martie 2025',
        place: 'LOCUL 2',
        category: 'Profesionist',
        type: 'tournament'
      },
      {
        id: 'bianca-stefan-cel-mare-5',
        title: 'Cupa „Ștefan cel Mare" ediția 5',
        date: 'Februarie 2025', // No specific date provided
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      },
      {
        id: 'bianca-vikingi-2025',
        title: 'Cupa Vikingilor 2025',
        date: 'Februarie 2025',
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      },
      {
        id: 'bianca-vikingi-2024',
        title: 'Cupa Vikingilor 2024',
        date: 'Februarie 2024',
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      },
      {
        id: 'bianca-stefan-cel-mare-4',
        title: 'Cupa „Ștefan cel Mare" ediția 4',
        date: 'Noiembrie 2024',
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      },
      {
        id: 'bianca-turneul-campionilor-2023',
        title: 'Turneul campionilor',
        date: 'Iunie 2023',
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      },
      {
        id: 'bianca-scorpions-2023',
        title: 'Cupa Scorpions barlad',
        date: 'Aprilie 2023',
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      },
      {
        id: 'bianca-scorpions-2024',
        title: 'Cupa Scorpions Bârlad 2024',
        date: 'Aprilie 2024', // No specific date provided
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      },
      {
        id: 'bianca-prieteniei-2023',
        title: 'Cupa prieteniei',
        date: 'Noiembrie 2023',
        place: 'LOCUL 1',
        category: 'Amatori',
        type: 'tournament'
      }
    ],
    campaigns: [
      {
        id: 'bianca-bordeianu-c-1',
        amountRaised: 0,
        isRunning: true,
        createdAt: '2025-05-14',
        endDate: '2025-06-14', // YYYY-MM-DD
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
