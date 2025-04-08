import React from 'react'
import Image from 'next/image'

import { SubstackSubscribe } from '@/components/substack-subscribe'

// Styled quote component for impactful quotes
const Quote = ({ children, author }: { children: React.ReactNode; author: string }) => (
  <div className="my-6 pl-4 border-l-4 border-primaryOrange">
    <p>{children}</p>
    {author && <p className="text-sm font-medium mt-1">— {author}</p>}
  </div>
)

// Highlight component for key moments
const Highlight = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-orange-50/50 p-4 rounded my-6">
    <p className="font-medium">{children}</p>
  </div>
)

// Section divider component
const Divider = () => <div className="border-t border-gray-200 my-8"></div>

// Enhanced section header
const SectionHeader = ({ children }: { children: React.ReactNode }) => <h3 className="mb-4">{children}</h3>

const StoryImage = ({ src, alt, caption }: { src: string; alt: string; caption?: string }) => (
  <div className="my-8 mx-auto flex justify-center">
    <div className="rounded-lg overflow-hidden">
      <div className="relative mx-auto">
        <Image src={src} alt={alt} width={500} height={200} className="object-cover" priority />
      </div>
      {caption && <div className="p-3 text-sm text-gray-600 italic bg-orange-50/50">{caption}</div>}
    </div>
  </div>
)

export const CampaignStoryContent = () => {
  return (
    <div className="space-y-6">
      <h3 className="text-center mb-8">Cum transformi joaca în performanță? Povestea lui Paul și Mircea</h3>

      <SectionHeader>Doi frați, o singură pasiune</SectionHeader>
      <p>
        Când Paul și Mircea au intrat prima dată pe terenul de tenis, nici nu împliniseră încă trei ani. Părinții lor,
        pasionați de sport, îi luau deseori pe teren, iar cei doi frați alergau în jurul fileului și priveau fascinați
        mingile care zburau peste teren. Primul lor antrenor, Cristi Bănică, i-a remarcat imediat și le-a propus
        părinților să formeze o grupă de „pitici".
      </p>

      <Quote author="Paul">
        La început eram cam bezmetici pe teren, vă dați seama, patru-cinci copii de trei ani coordonați de un antrenor.
        Făceam multe jocuri de coordonare și mișcare. La trei ani nu era tenis, era joacă și acomodare cu mediul. Dar
        ne-a plăcut.
      </Quote>

      <p>
        Mircea păstrează și astăzi aceeași bucurie a jocului de atunci:&nbsp;
        <span className="text-primaryOrange font-semibold">
          „Încă mă joc cu mingea în fiecare zi și mă bucur enorm de asta!"
        </span>
      </p>

      <Divider />

      <SectionHeader>Drumul spre performanță și alegerile conștiente</SectionHeader>
      <p>
        În spatele acestei bucurii constante se ascunde un drum plin de sacrificii și disciplină. Paul și Mircea au
        înțeles repede că, pentru a atinge performanța, este nevoie de alegeri conștiente.
      </p>

      <Quote author="Mircea">
        Când faci sport de performanță, viața ta e împărțită între școală și antrenamente sau turnee. Nu prea mai este
        timp pentru altceva – petreceri, ieșiri în oraș, nimic. Ocazional mai ieșim cu prietenii la un film sau la
        fotbal, în weekendurile când nu avem turnee.
      </Quote>

      <Highlight>
        Paul nu privește aceste lucruri ca pe sacrificii, ci ca pe alegeri asumate: „Prietenii noștri aleg să meargă în
        club, noi alegem să ne culcăm devreme pentru a fi odihniți a doua zi. Nu e cu supărare, e alegerea noastră."
      </Highlight>

      <p>
        <span className="font-semibold text-primaryOrange">
          „Dacă suntem obosiți, nu facem față pe teren a doua zi și asta e și mai supărător."
        </span>
      </p>

      <p>
        Chiar și alegerile mici contează mult.&nbsp;
        <span className="text-primaryOrange font-semibold">
          „Alegem să bem doar apă. Normal că ne plac sucurile, sunt dulci, bune. Dar dacă începi să bei Fanta sau Cola,
          e greu să te oprești. Deci alegi apa. E o alegere conștientă"
        </span>
        , povestește Mircea.
      </p>

      <Divider />

      <SectionHeader>Lecții despre perseverență</SectionHeader>
      <p>Paul recunoaște că tenisul i-a oferit o perspectivă sănătoasă asupra eșecului:</p>

      <Quote author="Paul">
        La tenis am învățat că nu e o dramă să pierzi sau să greșești. Întotdeauna există a doua șansă – ai greșit
        primul serviciu, e ok, mai ai unul la dispoziție.
      </Quote>

      <p>Pentru Mircea, presiunea cea mai mare vine din interior:</p>

      <Quote author="Mircea">
        Când sunt pe teren, mă simt liber. Dar mă și enervez repede, cam ca Medvedev. E o luptă continuă cu emoțiile
        mele.
      </Quote>

      <p>
        În momentele dificile, frații își amintesc că nu sunt singuri. Mircea povestește cu emoție despre un moment
        dificil când antrenoarea lui, Lia Ungur, l-a susținut necondiționat:
      </p>

      <Highlight>„N-o să te las la greu, Mircea! Reușim împreună!"</Highlight>

      <p>
        Paul completează:&nbsp;
        <span className="font-semibold text-primaryOrange">
          "Oricât de mici ar fi reușitele, vreau să le împărtășesc cu echipa mea – familia, antrenorii și toți cei care
          ne susțin."
        </span>
      </p>

      <Divider />

      <SectionHeader>Drumul spre visuri mari începe acum</SectionHeader>
      <p>
        Paul își dorește să reprezinte România în competițiile internaționale. Pentru el, tenisul înseamnă lecții de
        viață, maturizare și perseverență.
      </p>

      <Highlight>
        Mircea visează ca peste câțiva ani să formeze alături de Paul „dublul de aur" al României: „Frații Bryan made in
        RO", spune el râzând.
      </Highlight>

      <p>
        Dar până acolo știe că trebuie să-și gestioneze emoțiile și să-și păstreze concentrarea pe fiecare punct
        jucat.&nbsp;
        <span className="font-semibold text-primaryOrange">
          „Victoria nu este obiectivul meu principal, pentru că nu e ceva ce pot controla mereu. În schimb, îmi propun
          să rămân calm și să-mi controlez emoțiile și sunt fericit să spun la finalul unui meci important: «Am reușit!»
          "
        </span>
      </p>

      <Divider />

      <div className="bg-orange-50/50 p-6 rounded-md border border-primaryOrange mt-8">
        <SectionHeader>Susținerea ta poate face diferența</SectionHeader>
        <p>
          Paul și Mircea sunt sportivi talentați, hotărâți și ambițioși, însă drumul către performanță necesită resurse
          constante.
        </p>
        <p className="my-6">
          Rămâi conectat cu povestea și progresul lor. Abonează-te la newsletter-ul nostru pentru a fi la curent cu
          noutățile și pentru a-i susține în drumul lor spre succes.
        </p>
        <p className="font-bold mb-6">Hai să construim împreună viitorul sportului românesc!</p>

        <SubstackSubscribe />
      </div>
    </div>
  )
}
