import type { Metadata } from 'next'

import { appConfig, applicationName } from '@/app-config'
import Image from 'next/image'
import { Calendar } from 'lucide-react'
import { redirect } from 'next/navigation'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `${applicationName} | Manifest`
  }
}

export default function ManifestPage() {
  if (appConfig.mode === 'comingSoon') {
    redirect('/')
  }

  return (
    <div className="container py-10 m:py-24 m:max-w-[1000px] m-auto">
      {/* Hero Section */}
      <section className="mb-12">
        <h1 className="text-4xl font-bold mb-6">Manifest: Nu mai vreau miracole.</h1>
        <div className="date-and-author flex items-center gap-2 mb-6">
          <div className="flex items-center text-gray-500">
            <Calendar className="w-6 h-6 mr-2" />
            <time dateTime="2021-09-15">22 Februarie 2025</time>
          </div>
          <div className="flex items-center text-gray-500">
            <span className="mr-2">|</span>
            <span>Bogdan Pogăcean</span>
          </div>
        </div>
        <div className=" relative rounded-md overflow-hidden mb-4 shadow-xl">
          <Image src="/bogdan.jpeg" alt="Bogdan Pogacean" width={1000} height={500} />
        </div>
      </section>

      {/* Manifesto Content */}
      <article className="leading-relaxed text-[20px]">
        {/* Opening Quote */}
        <p className="italic font-bold mb-8 ">"M-am săturat să fie un miracol performanța sportivă în România."</p>

        <p className="mb-6">
          Această propoziție mă bântuie de ani buni. Am văzut-o cu ochii mei - generații întregi de sportivi talentați
          care s-au pierdut în negura uitării. Tineri extraordinari care au renunțat la visele lor nu din lipsă de
          talent, ci din lipsa resurselor. Părinți care au fost forțați să aleagă între pasiunea copilului lor și
          stabilitatea financiară a familiei.
        </p>

        <p className="mb-6">
          Îl citez pe David Popovici în acest manifest nu doar pentru că este un campion extraordinar, ci pentru că el
          reprezintă perfect vocea unei noi generații de sportivi români: lucizi, direcți și dornici de schimbare. În
          interviurile și pozițiile sale publice, David a vorbit constant despre problemele sistemice din sportul
          românesc și nevoia de schimbare, exact lucrurile care m-au inspirat să creez Athlete Path.
        </p>

        <p className="mb-6">
          Iar când îl ascult vorbind despre realitatea sportului românesc, despre costurile echipamentelor profesioniste
          care împovărează familiile sportivilor, despre condițiile improprii de la bazinul Lia Manoliu, despre lipsa
          unei strategii sportive coerente, realizez că nimic nu s-a schimbat fundamental în sistem. Continuăm să tratăm
          performanța sportivă ca pe o anomalie, ca pe o minune inexplicabilă care se întâmplă în ciuda sistemului, nu
          datorită lui.
        </p>

        <p className="mb-6">
          Dar aici e paradoxul care mă motivează să creez Athlete Path: România produce în continuare sportivi de
          calibru mondial. David Popovici, Simona Halep, echipa națională de tenis de masă feminin cu medalii europene
          strălucitoare, Cristina Neagu (desemnată cea mai bună handbalistă din lume pentru a patra oară). Acestea sunt
          doar câteva exemple, iar lista poate continua.
        </p>

        <p className="mb-6">
          În ciuda infrastructurii precare, a lipsei de finanțare și a inexistenței unei strategii coerente, talentul
          românesc găsește mereu o cale să strălucească. Iar asta nu face decât să mă întreb: câți campioni am fi avut
          dacă acești sportivi ar fi avut din start susținerea de care au nevoie?
        </p>

        <p className="mb-8 px-6 py-4 bg-orange-100 rounded-lg border-l-4 border-orange-700">
          Sportul este cea mai brutală și mai sinceră lecție de viață pusă pe fast forward. Te învață despre disciplină,
          despre eșec, despre ridicare și despre excelență. Dar în România, sportul te învață și alte lecții: cum să
          supraviețuiești cu un stomac gol în cantonament, cum să te antrenezi în condiții improprii, cum să-ți păstrezi
          motivația când nimănui nu-i pasă de tine.
        </p>

        <p className="mb-6">
          Athlete Path se naște din refuzul meu de a accepta această realitate. Este platforma care va transforma modul
          în care susținem sportivii români. Nu mai vreau să așteptăm ca talentele să ajungă la performanță "în ciuda
          sistemului". Vreau să construim împreună sistemul care să-i propulseze spre excelență.
        </p>

        <p className="mb-6">
          Viziunea mea este simplă dar ambițioasă: vreau ca fiecare sportiv talentat din România să aibă șansa de a-și
          atinge potențialul maxim. Vreau să construim o comunitate puternică în care sportivii să se susțină reciproc,
          împărtășind experiențe și resurse peste barierele diferitelor discipline sportive.
        </p>

        <p className="mb-6">
          Nu mai putem aștepta. În timp ce instituțiile statului dezbat la nesfârșit strategii și bugete pentru sport,
          talente incredibile se pierd zilnic. Fiecare săptămână de întârziere înseamnă încă un sportiv care renunță la
          visul său.
        </p>

        <p className="mb-6">
          Athlete Path este răspunsul meu la întrebarea: "Cum ajungi acolo fără bani? Cum ajungi acolo fără susținere?"
          Este platforma care va conecta direct sportivii cu susținătorii lor, care va aduce transparență totală în
          utilizarea donațiilor și care va crea un ecosistem complet de dezvoltare sportivă.
        </p>

        <p className="mb-6">
          Sunt convins că există mii de oameni care vor să susțină sportul românesc, dar nu știu cum. Există antrenori
          excepționali, nutriționiști, specialiști în pregătire fizică și mentală care pot contribui la dezvoltarea
          sportivilor noștri. Tot ce trebuie să facem este să-i conectăm, să creăm podurile necesare între talent și
          suport.
        </p>

        <p className="mb-6 px-6 py-4 bg-orange-100 rounded-lg border-l-4 border-orange-700">
          Nu mai vreau să aud că "nu ne-am născut în locul potrivit". România este locul potrivit. Are talent din
          abundență. Are pasiune pentru sport. Are campioni care inspiră generații. Tot ce ne lipsește este
          infrastructura care să transforme aceste ingrediente într-o rețetă constantă de succes.
        </p>

        <p className="mb-6">
          Athlete Path este această infrastructură. Este promisiunea mea către fiecare sportiv tânăr că nu va mai trebui
          să lupte singur. Că va avea susținerea de care are nevoie pentru a înflori. Că performanța sa nu va mai fi un
          miracol, ci rezultatul firesc al unui sistem care funcționează.
        </p>

        <p className="mb-6s">
          Hai să facem asta împreună. Pentru că sunt convins că următorul mare talent al sportului românesc există deja.
          Acești tineri sunt acolo, în săli de antrenament modeste din toată țara, visând la glorie. Tot ce trebuie să
          facem este să ne asigurăm că au șansa de a-și transforma visul în realitate.
        </p>

        {/* Final Call to Action */}
        <p className="font-bold mt-12 mb-8">Este timpul să transformăm "miracolele" în normalitate.</p>
      </article>
    </div>
  )
}
