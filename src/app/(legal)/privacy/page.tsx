import type { Metadata } from 'next'

import { applicationName } from '@/app-config'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `${applicationName} | Politica de confidențialitate`
  }
}

export default function PrivacyPage() {
  return (
    <div className="container py-10 m:max-w-[700px] m-auto">
      <section className="mb-12">
        <h1 className="text-4xl m:text-5xl mb-6">Politica privind Protecția Datelor cu Caracter Personal</h1>
        <p className="text-gray-500 mb-8">Ultima actualizare: 11.08.2025</p>
      </section>

      <section className="mb-8">
        <p className="mb-4">
          Acest document descrie regulile și principiile aplicabile prelucrării datelor dumneavoastră cu caracter
          personal atunci când vizitați site-ul{' '}
          <a href="https://athletepath.pro" className="text-blue-600 hover:underline">
            https://athletepath.pro
          </a>
          , susțineți o campanie sau interacționați cu serviciile oferite de Athlete Path.
        </p>

        <p className="mb-2">Scopul acestei politici este să vă informeze cu privire la:</p>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li>ce date cu caracter personal colectăm despre dumneavoastră;</li>
          <li>cum utilizăm aceste date;</li>
          <li>drepturile de care beneficiați în calitate de persoană vizată;</li>
          <li>și ce măsuri luăm pentru a asigura securitatea și confidențialitatea datelor dumneavoastră.</li>
        </ul>

        <p className="mb-4">
          Dacă aveți întrebări sau solicitări legate de protecția datelor, ne puteți contacta oricând la
          adresa de e-mail{' '}
          <a href="mailto:contact@athletepath.pro" className="text-blue-600 hover:underline">
            contact@athletepath.pro
          </a>{' '}
          – iar echipa noastră vă va răspunde cu promptitudine.
        </p>
      </section>

      <section id="introducere" className="mb-8">
        <h2 className="font-semibold mb-4">Introducere</h2>

        <p className="mb-4">
          Platforma{' '}
          <a href="https://athletepath.pro" className="text-blue-600 hover:underline">
            https://athletepath.pro
          </a>{' '}
          este operată de ATHLETE PATH SRL, o societate înregistrată în România, cu sediul în Cluj-Napoca, care se
          angajează să vă respecte drepturile fundamentale și să prelucreze datele dumneavoastră cu caracter personal în
          conformitate cu legislația aplicabilă, în special Regulamentul (UE) 2016/679 (GDPR) și Legea nr. 190/2018.
        </p>

        <p className="mb-4">
          Prin utilizarea site-ului și a funcționalităților sale, confirmați că ați citit și sunteți de acord cu această
          Politică.
        </p>
      </section>

      <section id="angajament" className="mb-8">
        <h2 className="font-semibold mb-4">Angajamentul nostru privind protecția datelor</h2>

        <p className="mb-2">
          Athlete Path se angajează să respecte cele mai înalte standarde în materie de confidențialitate, etică și
          protecția datelor. Ne angajăm:
        </p>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li>să colectăm doar datele strict necesare în scopurile precizate în această politică;</li>
          <li>să nu comercializăm sau vindem datele dumneavoastră către terți;</li>
          <li>să lucrăm exclusiv cu furnizori care respectă aceleași standarde de protecție a datelor;</li>
          <li>să vă respectăm drepturile în calitate de persoană vizată și să vă oferim transparență totală.</li>
        </ul>
      </section>

      <section id="despre-politica" className="mb-8">
        <h2 className="font-semibold mb-4">Despre această Politică</h2>

        <p className="mb-4">
          Această politică se aplică tuturor vizitatorilor, susținătorilor, părinților/tutorilor sportivilor și altor
          persoane care interacționează cu platforma Athlete Path.
        </p>

        <p className="mb-2">Politica explică în detaliu:</p>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li>care sunt temeiurile legale pentru prelucrarea datelor;</li>
          <li>cum și în ce condiții datele pot fi partajate cu terți;</li>
          <li>cum vă puteți exercita drepturile, inclusiv dreptul de acces, rectificare, ștergere și opoziție;</li>
          <li>și cum sunt protejate datele prin măsuri tehnice și organizatorice.</li>
        </ul>

        <p className="mb-4">
          Actualizările acestei Politici pot surveni oricând pentru a reflecta modificări legislative sau operaționale.
          Orice modificare va fi publicată pe această pagină, iar data actualizării va fi indicată în partea de sus a
          documentului.
        </p>
      </section>

      <section id="rezumat" className="mb-8">
        <h2 className="font-semibold mb-4">Rezumat (pentru o înțelegere rapidă)</h2>

        <p className="mb-2">Dacă nu aveți timp să citiți întreaga politică acum, iată câteva principii esențiale:</p>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li>Nu folosim datele personale în scopuri comerciale și nu le vindem către terți.</li>
          <li>Colectăm doar informațiile strict necesare pentru a oferi serviciile noastre.</li>
          <li>Respectăm toate drepturile prevăzute de GDPR, iar dumneavoastră le puteți exercita în orice moment.</li>
          <li>
            Datele pot fi partajate cu furnizori de servicii (IT, plăți, contabilitate, marketing etc.), doar în baza
            unor contracte și acorduri de confidențialitate.
          </li>
          <li>
            Pentru orice întrebări, scrieți-ne oricând la{' '}
            <a href="mailto:contact@athletepath.pro" className="text-blue-600 hover:underline">
              contact@athletepath.pro
            </a>
          </li>
        </ul>
      </section>

      <section id="cine-suntem" className="mb-8">
        <h2 className="font-semibold mb-4">Cine suntem?</h2>

        <p className="mb-4">
          Athlete Path („noi", „platforma", „Athlete Path") este un proiect operat de ATHLETE PATH
          SRL, o societate comercială înregistrată în România, cu sediul în Cluj-Napoca, Aleea Azuga nr.
          3, Et. 3, Ap. 40, județul Cluj, având Cod Unic de Înregistrare 51495966 și Număr de
          Înregistrare la Registrul Comerțului J2025020519000, reprezentată legal prin dl. Bogdan
          Pogăcean, în calitate de administrator.
        </p>

        <p className="mb-4">
          În calitate de operator de date cu caracter personal, Athlete Path stabilește scopurile și mijloacele prin
          care sunt prelucrate datele dumneavoastră personale atunci când interacționați cu platforma noastră (de
          exemplu, atunci când susțineți o campanie, vizualizați conținut sau trimiteți informații pentru publicare).
        </p>

        <p className="mb-4">
          Ne puteți contacta oricând pentru informații suplimentare privind prelucrarea datelor cu caracter personal la
          adresa de e-mail:{' '}
          <a href="mailto:contact@athletepath.pro" className="text-blue-600 hover:underline">
            contact@athletepath.pro
          </a>
          .
        </p>
      </section>

      <section id="date-personale" className="mb-8">
        <h2 className="font-semibold mb-4">Datele dumneavoastră cu caracter personal</h2>

        <p className="mb-4">
          Athlete Path colectează și prelucrează date cu caracter personal diferite, în funcție de tipul de interacțiune
          pe care o aveți cu platforma. Mai jos regăsiți detaliile aferente fiecărei categorii de utilizatori:
        </p>

        <div className="mb-6">
          <h3 className="font-medium mb-3">A. Pentru Sportivi</h3>

          <p className="mb-2">
            Atunci când un sportiv este înscris pe platformă, prelucrăm următoarele categorii de date
            personale:
          </p>

          <h4 className="font-medium mt-4 mb-2">1. Date de identificare și contact</h4>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Nume și prenume al sportivului</li>
            <li>Vârsta sportivului</li>
            <li>Sportul practicat</li>
            <li>Nume și prenume al tutorelui legal (dacă este cazul)</li>
            <li>Adresă de e-mail și număr de telefon al tutorelui legal (dacă este cazul)</li>
            <li>Localitate (dacă este furnizată)</li>
            <li>Fotografii de profil și alte imagini relevante</li>
            <li>Video reprezentativ sau alt material media</li>
          </ul>

          <h4 className="font-medium mt-4 mb-2">2. Date privind campania</h4>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Povestea sportivului și obiectivele personale</li>
            <li>Sumele solicitate și descrierea scopului campaniei</li>
            <li>Conținut media furnizat (fotografii, videoclipuri, descrieri), inclusiv imaginea și
            vocea sportivului minor (dacă este cazul)</li>
            <li>Actualizări sau testimoniale despre progresul sportivului</li>
            <li>Detalii despre evenimentele, competițiile sau alte activități pentru care se
            solicită susținere</li>
          </ul>

          <h4 className="font-medium mt-4 mb-2">3. Date legate de justificarea fondurilor</h4>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>
              Facturi, chitanțe sau alte documente justificative care dovedesc modul în care fondurile au fost folosite
            </li>
            <li>
              Informații despre furnizori de echipamente, antrenamente, competiții sau alte cheltuieli legate de
              activitatea sportivă
            </li>
          </ul>

          <h4 className="font-medium mt-4 mb-2">4. Date colectate automat prin utilizarea platformei</h4>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Adresă IP, tip dispozitiv, browser, sistem de operare</li>
            <li>Comportament pe site (ex: pagini vizitate, durată sesiune, clicuri)</li>
            <li>Cookie-uri (conform Politicii de Cookie-uri)</li>
          </ul>

          <h4 className="font-medium mt-4 mb-2">5. Date privind participarea la activități promoționale</h4>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Informații privind participarea sportivului la filmări și înregistrări video pentru
            campaniile sale</li>
            <li>Materiale media generate (fotografii, videoclipuri) care vor fi utilizate în scopuri
            promoționale pe platformă sau pe canale externe</li>
          </ul>

          <p className="font-medium">Notă:</p>
          <p className="italic text-sm mb-4">
            Sportivii pot crea conturi pe platformă începând de la vârsta de 16 ani, direct, fără intervenția
            părintelui sau a tutorelui legal. Pentru sportivii minori sub 18 ani, părintele sau tutorele legal
            trebuie să își exprime acordul explicit și va fi notificat prin email cu privire la activitățile contului
            minorului. Toate materialele media care includ imaginea sau vocea sportivului minor sunt
            utilizate exclusiv în conformitate cu acordul părintelui sau tutorelui legal.
          </p>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">B. Pentru Susținători</h3>

          <p className="mb-2">
            Atunci când alegi să susții un sportiv printr-o contribuție financiară, Athlete Path poate prelucra
            următoarele date personale:
          </p>

          <h4 className="font-medium mt-4 mb-2">1. Date de identificare și contact</h4>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Nume și prenume (opțional, în funcție de modalitatea de completare)</li>
            <li>Adresă de e-mail (obligatorie pentru confirmarea plății)</li>
            <li>Alte date de contact, dacă sunt transmise voluntar prin comunicare directă (e.g., prin e-mail)</li>
          </ul>

          <h4 className="font-medium mt-4 mb-2">2. Date legate de contribuții financiare</h4>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Suma susținută</li>
            <li>Data tranzacției</li>
            <li>Confirmare de plată emisă de procesatorul Stripe</li>
            <li>Valută, referințe de tranzacție</li>
          </ul>

          <p className="font-medium">Important:</p>
          <p className="mb-4">
            Athlete Path nu colectează și nu stochează datele cardului bancar. Toate tranzacțiile sunt procesate direct
            prin Stripe, conform standardelor de securitate PCI-DSS.
          </p>

          <h4 className="font-medium mt-4 mb-2">3. Date colectate automat prin utilizarea platformei</h4>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Adresă IP, browser, sistem de operare, tipul dispozitivului</li>
            <li>Informații privind comportamentul de navigare pe site</li>
            <li>Module cookie și tehnologii similare</li>
          </ul>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">C. Date colectate de la terți</h3>

          <p className="mb-4">
            Atât pentru sportivi, cât și pentru Susținători, anumite date cu caracter personal pot fi colectate,
            prelucrate sau transmise prin intermediul unor furnizori externi de încredere, exclusiv în scopul furnizării
            funcționalităților platformei Athlete Path. Acești furnizori acționează în numele nostru, în baza unor
            acorduri contractuale, și sunt obligați să respecte normele GDPR și standarde ridicate de securitate a
            datelor.
          </p>

          <p className="mb-2">Printre acești parteneri se numără:</p>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>
              Stripe – pentru procesarea plăților online, care poate prelucra datele necesare finalizării tranzacției,
              cum ar fi: suma plătită, data, valuta, confirmarea plății și adresa de e-mail.
            </li>
            <li>
              Furnizori IT și de mentenanță tehnică – care asigură funcționarea și securitatea platformei, inclusiv
              infrastructura de hosting și protecție anti-fraudă.
            </li>
            <li>
              Servicii de e-mailing și newsletter (ex: Substack) – utilizate pentru trimiterea de noutăți, actualizări
              despre campanii, articole și informații legate de Athlete Path.
            </li>
          </ul>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">Newsletter – Substack</h3>

          <p className="mb-4">
            Dacă alegi să te abonezi la newsletter-ul Athlete Path, adresa ta de e-mail va fi prelucrată prin
            intermediul platformei Substack, un furnizor specializat în livrarea de conținut informativ prin e-mail.
          </p>

          <p className="mb-2">Prin abonare, ești de acord ca:</p>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>
              Substack să prelucreze adresa ta de e-mail în conformitate cu propria Politică de Confidențialitate,
              disponibilă pe site-ul lor oficial (https://substack.com/privacy);
            </li>
            <li>
              să primești periodic comunicări din partea Athlete Path, cu posibilitatea de a-ți retrage consimțământul
              oricând.
            </li>
          </ul>

          <p className="mb-4">
            Te poți dezabona în orice moment, folosind linkul de „unsubscribe" inclus în fiecare e-mail primit prin
            newsletter, fără a afecta alte servicii oferite de Athlete Path.
          </p>
        </div>
      </section>

      <section id="scopul-prelucrarii" className="mb-8">
        <h2 className="font-semibold mb-4">Scopul prelucrării datelor cu caracter personal</h2>

        <p className="mb-4">
          Prelucrarea datelor dumneavoastră cu caracter personal de către Athlete Path se bazează pe cel puțin una
          dintre următoarele baze legale:
        </p>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li>Executarea unui contract sau a unui raport juridic între părți;</li>
          <li>
            Îndeplinirea obligațiilor legale care ne revin (ex: evidență contabilă, fiscalitate, raportări către
            autorități);
          </li>
          <li>Interesul nostru legitim (ex: securitatea platformei, prevenirea fraudei, promovarea activității);</li>
          <li>
            Consimțământul dumneavoastră explicit (în special pentru comunicări comerciale sau publicarea de conținut
            media).
          </li>
        </ul>

        <p className="mb-4">Mai jos sunt detaliate principalele scopuri pentru care prelucrăm datele dumneavoastră:</p>

        <div className="mb-6">
          <h3 className="font-medium mb-3">1. Pentru furnizarea serviciilor platformei Athlete Path</h3>

          <p className="mb-2">
            Prelucrăm datele cu caracter personal pentru a asigura funcționarea platformei și interacțiunile esențiale
            între sportivi (prin tutori) și susținători:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Verificarea și aprobarea profilurilor sportivilor (prin datele furnizate de părinți/tutori);</li>
            <li>Publicarea campaniilor (informații despre obiective, sport practicat, conținut media);</li>
            <li>Procesarea contribuțiilor financiare prin Stripe;</li>
            <li>Gestionarea deconturilor și validarea documentelor justificative (ex: facturi);</li>
            <li>Transmiterea de actualizări despre progresul campaniei;</li>
            <li>Comunicarea între echipa Athlete Path și utilizatori.</li>
          </ul>

          <p className="mb-2">Temei legal: executarea unui contract / interes legitim.</p>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">2. Pentru îndeplinirea obligațiilor legale</h3>

          <p className="mb-2">Prelucrăm datele personale necesare pentru:</p>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Emiterea de facturi și documente justificative;</li>
            <li>Evidența contabilă și fiscală a contribuțiilor primite;</li>
            <li>Rapoarte interne și externe, cerute de legislație (inclusiv audit, conformitate).</li>
          </ul>

          <p className="mb-2">Temei legal: obligație legală.</p>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">3. Pentru comunicarea cu dumneavoastră</h3>

          <p className="mb-4">
            Dacă ne contactați prin formularul de pe site sau prin e-mail, vom prelucra datele transmise pentru a
            răspunde solicitărilor dumneavoastră sau pentru a gestiona feedback-ul primit.
          </p>

          <p className="mb-2">Temei legal: interes legitim.</p>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">4. Pentru trimiterea de newslettere și actualizări prin e-mail</h3>

          <p className="mb-4">
            Dacă vă abonați la newsletter-ul nostru, vă vom trimite informații despre campanii noi, sportivi înscriși,
            evoluția campaniilor și alte noutăți relevante. Aceste mesaje sunt transmise prin platforma Substack, iar
            prelucrarea se bazează pe consimțământul dumneavoastră, care poate fi retras oricând.
          </p>

          <p className="mb-4">
            Vă puteți dezabona în orice moment folosind linkul de „Unsubscribe" din fiecare e-mail primit.
          </p>

          <p className="mb-2">Temei legal: consimțământ.</p>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">5. Pentru promovarea sportivilor și a activităților platformei</h3>

          <p className="mb-4">
            Putem utiliza conținutul media (fotografii, video, texte) furnizat de părinți sau tutori
            pentru a promova campaniile sportivilor, inclusiv pe rețele sociale, în newslettere,
            bannere sau alte materiale publice.
          </p>

          <p className="mb-4">
            Această prelucrare se bazează pe acordul tutorelui legal și/sau interesul legitim al
            platformei de a-și promova activitatea într-un mod transparent și etic.
          </p>

          <p className="mb-4">
            În unele cazuri, putem publica testimoniale scrise sau video despre impactul
            campaniilor, cu acordul explicit al persoanelor vizate.
          </p>

          <p className="mb-2">Temei legal: consimțământ / interes legitim.</p>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">6. Pentru crearea și utilizarea de conținut video și foto</h3>

          <p className="mb-4">
            Prelucrăm conținutul media generat de sportivi (fotografii, videoclipuri, înregistrări
            audio) pentru a promova campaniile acestora pe platformă sau pe canale externe. De
            asemenea, putem solicita sportivilor să participe la filmări și sesiuni foto, în scopul
            promovării campaniilor lor. Această prelucrare este o condiție contractuală necesară
            pentru a putea utiliza platforma și a lansa campanii. Sportivii trebuie să fie de acord cu
            această prelucrare pentru a putea beneficia de serviciile platformei.
          </p>

          <p className="mb-2">Temei legal: interes legitim / contract.</p>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">7. Pentru punerea în legătură cu serviciile de pe platformă</h3>

          <p className="mb-4">
            Putem utiliza datele sportivilor pentru a-i conecta cu diverse servicii disponibile pe
            platformă, cum ar fi psihologi sportivi, antrenori sau alte servicii specializate care pot
            sprijini dezvoltarea acestora. Prelucrarea acestor date se va face doar cu acordul
            explicit al sportivului sau al tutorelui legal, în cazul minorilor.
          </p>

          <p className="mb-2">Temei legal: consimțământ.</p>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">8. Pentru analize statistice și îmbunătățirea serviciilor</h3>

          <p className="mb-2">
            Colectăm date tehnice privind utilizarea site-ului (adresă IP, browser, comportament de navigare etc.)
            pentru:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>analiza performanței platformei;</li>
            <li>detectarea erorilor;</li>
            <li>optimizarea funcționalității;</li>
            <li>prevenirea utilizărilor abuzive.</li>
          </ul>

          <p className="mb-4">
            Aceste date sunt prelucrate în formă agregată, fără a identifica direct utilizatorii, și pot fi furnizate de
            terți specializați (ex: servicii de analiză web, cookies).
          </p>

          <p className="mb-2">Temei legal: interes legitim.</p>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">9. Pentru protejarea drepturilor noastre legale</h3>

          <p className="mb-4">
            În cazul unor litigii, suspiciuni de fraudă, solicitări din partea autorităților sau controale, este posibil
            să folosim datele colectate pentru a ne apăra drepturile sau pentru a respecta obligațiile impuse de lege.
          </p>

          <p className="mb-2">Temei legal: interes legitim / obligație legală.</p>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">10. Pentru gestionarea și validarea contribuțiilor financiare</h3>

          <p className="mb-4">
            Prelucrăm datele financiare (ex: detalii tranzacționale, date de plată) pentru a asigura
            procesarea corectă a contribuțiilor, efectuarea de rambursări, precum și pentru
            prevenirea fraudelor și gestionarea disputelor.
          </p>

          <p className="mb-2">Temei legal: executarea unui contract / obligație legală.</p>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">11. Pentru gestionarea campaniilor și interacțiunii cu susținătorii</h3>

          <p className="mb-4">
            Prelucrăm datele legate de campaniile publicate pe platformă pentru a facilita procesul
            de susținere a sportivilor, inclusiv interacțiunea directă cu susținătorii și actualizarea
            acestora cu privire la progresul campaniilor.
          </p>

          <p className="mb-2">Temei legal: executarea unui contract / interes legitim.</p>
        </div>
      </section>

      <section id="perioada-pastrare" className="mb-8">
        <h2 className="font-semibold mb-4">Pentru cât timp păstrăm datele dumneavoastră cu caracter
        personal?</h2>

        <p className="mb-4">
          Athlete Path păstrează datele dumneavoastră cu caracter personal doar pe perioada necesară
          pentru atingerea scopurilor pentru care au fost colectate sau cât timp este impus de obligațiile
          legale aplicabile.
        </p>

        <div className="mb-6">
          <h3 className="font-medium mb-3">1. Date legate de campaniile sportivilor și contribuțiile susținătorilor</h3>

          <p className="mb-4">
            Datele furnizate pentru lansarea campaniilor, susținerea acestora, transmiterea dovezilor sau
            justificarea fondurilor vor fi păstrate pe durata derulării campaniei și pentru o perioadă de până
            la 3 ani după finalizarea acesteia, pentru a permite auditul intern, verificarea utilizării fondurilor
            și soluționarea eventualelor dispute.
          </p>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">2. Datele personale din newsletter</h3>

          <p className="mb-4">
            Datele colectate pentru trimiterea newsletterului (ex: adresa de e-mail) sunt păstrate doar cât timp sunteți
            abonat. În momentul în care decideți să vă dezabonați, adresa dumneavoastră de e-mail va fi ștearsă
            definitiv din baza de date gestionată prin Substack.
          </p>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">3. Datele financiare (ex: facturi, dovezi de plată, date de contribuții)</h3>

          <p className="mb-4">
            Conform legislației contabile și fiscale în vigoare în România, păstrăm documentele financiar-contabile,
            inclusiv cele care conțin date cu caracter personal (facturi, dovezi de contribuții, raportări aferente)
            pentru o perioadă de minimum 5 ani, calculată de la data încheierii exercițiului financiar în cursul căruia
            au fost întocmite (conform Legii nr. 82/1991 – Legea contabilității).
          </p>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">4. Date colectate prin cookie-uri și alte tehnologii de analiză</h3>

          <p className="mb-4">
            Datele tehnice și statistice colectate automat de pe site (IP, browser, sesiune, comportament) sunt păstrate
            pe o durată limitată, în general între 6 și 12 luni, în funcție de politica furnizorilor de servicii de
            analiză web, și doar în formă agregată sau pseudonimizată, fără a permite identificarea directă.
          </p>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">5. Obligații suplimentare</h3>

          <p className="mb-2">În anumite situații, putem păstra anumite date pentru o perioadă mai lungă, dacă:</p>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>acest lucru este necesar pentru apărarea drepturilor noastre legale într-o procedură juridică;</li>
            <li>avem obligația legală de arhivare sau de furnizare a informațiilor către autorități;</li>
            <li>păstrarea este necesară pentru prevenirea fraudelor, audituri sau investigații interne.</li>
          </ul>
        </div>
      </section>

      <section id="transmiterea-datelor" className="mb-8">
        <h2 className="font-semibold mb-4">Transmiterea datelor cu caracter personal</h2>

        <p className="mb-4">
          În desfășurarea activităților platformei Athlete Path, putem transmite sau permite accesul la anumite date cu
          caracter personal către terți, doar în măsura în care acest lucru este necesar, justificat și în conformitate
          cu Regulamentul (UE) 2016/679 (GDPR).
        </p>

        <p className="mb-4">
          Transmiterea se realizează numai în baza unui temei legal valabil, iar partenerii noștri sunt atent selectați
          și obligați contractual să respecte standardele de securitate și confidențialitate.
        </p>

        <p className="mb-2">Categoriile de destinatari includ:</p>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li>Persoane împuternicite în sensul art. 28 GDPR (prestatori care prelucrează date în numele nostru);</li>
          <li>
            Furnizori de servicii de plată, precum Stripe, care procesează contribuțiile financiare
            efectuate prin platformă;
          </li>
          <li>Furnizori de servicii IT, de găzduire și mentenanță tehnică, care susțin infrastructura platformei;</li>
          <li>
            Furnizori de servicii de contabilitate, implicați în evidența și raportarea veniturilor din
            contribuții;
          </li>
          <li>
            Furnizori de servicii de e-mail și comunicare, precum Substack, prin care trimitem
            newslettere sau notificări legate de activitatea platformei;
          </li>
          <li>
            Furnizori de servicii juridice (avocați, consultanți) – în cazul gestionării unor litigii,
            reclamații sau obligații legale;
          </li>
          <li>
            Autorități publice (ANAF, instanțe de judecată, autorități de supraveghere) – în măsura
            în care ni se solicită, conform legii.
          </li>
        </ul>

        <p className="italic mb-4">
          Notă: Nu vindem, nu închiriem și nu divulgăm datele dumneavoastră către terți în scopuri comerciale.
        </p>

        <p className="mb-4">
          Dacă doriți o listă completă și actualizată a furnizorilor sau partenerilor cu care colaborăm pentru
          prelucrarea datelor personale, ne puteți contacta în scris la{' '}
          <a href="mailto:contact@athletepath.pro" className="text-blue-600 hover:underline">
            contact@athletepath.pro
          </a>{' '}
          și vom răspunde în cel mai scurt timp.
        </p>
      </section>

      <section id="drepturile-dvs" className="mb-8">
        <h2 className="font-semibold mb-4">Drepturile dumneavoastră</h2>

        <p className="mb-4">
          În calitate de persoană vizată, aveți următoarele drepturi în ceea ce privește prelucrarea datelor cu caracter
          personal de către ATHLETE PATH SRL:
        </p>

        <div className="mb-6">
          <h3 className="font-medium mb-3">Dreptul de acces</h3>

          <p className="mb-4">
            Ne puteți solicita să confirmăm dacă prelucrăm datele dumneavoastră cu caracter personal și să vă oferim o
            copie a acestora. Vom explica ce date prelucrăm, în ce scop, cui le dezvăluim, dacă le transferăm în afara
            țării, cât timp le păstrăm, ce măsuri de securitate aplicăm și care sunt drepturile de care beneficiați în
            baza legii.
          </p>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">Dreptul la rectificare</h3>

          <p className="mb-4">
            Ne puteți cere să corectăm sau completăm datele dumneavoastră personale inexacte ori incomplete. Este
            posibil să verificăm exactitatea informațiilor înainte de a efectua rectificarea.
          </p>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">Dreptul la ștergerea datelor („dreptul de a fi uitat")</h3>

          <p className="mb-2">Puteți solicita ștergerea datelor dumneavoastră în următoarele situații:</p>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Nu mai sunt necesare pentru scopurile pentru care au fost colectate;</li>
            <li>Vă retrageți consimțământul (în cazul în care temeiul prelucrării a fost consimțământul);</li>
            <li>Datele au fost prelucrate ilegal;</li>
            <li>Vă opuneți prelucrării și nu există motive legitime care să prevaleze;</li>
            <li>Avem obligația legală de a le șterge.</li>
          </ul>

          <p className="mb-2">Putem refuza ștergerea datelor în cazul în care:</p>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Avem obligația legală de a le păstra (ex: facturi);</li>
            <li>Sunt necesare pentru constatarea, exercitarea sau apărarea unui drept în instanță.</li>
          </ul>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">Dreptul la restricționarea prelucrării</h3>

          <p className="mb-2">Aveți dreptul de a solicita restricționarea prelucrării datelor în următoarele cazuri:</p>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Contestați exactitatea datelor (pentru perioada în care le verificăm);</li>
            <li>Datele nu mai sunt necesare, dar le solicitați pentru un drept în instanță;</li>
            <li>Prelucrarea este ilegală, dar nu doriți ștergerea;</li>
            <li>Vă opuneți prelucrării, iar verificarea interesului nostru legitim este în curs.</li>
          </ul>

          <p className="mb-2">Chiar și în caz de restricție, putem utiliza datele doar:</p>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Cu consimțământul dumneavoastră;</li>
            <li>Pentru constatarea sau apărarea unui drept în instanță;</li>
            <li>Pentru protejarea drepturilor unei alte persoane fizice sau juridice.</li>
          </ul>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">Dreptul la portabilitatea datelor</h3>

          <p className="mb-2">
            Aveți dreptul să ne solicitați transferul datelor dumneavoastră personale către dumneavoastră sau către un
            alt operator, într-un format structurat, utilizat în mod obișnuit și care poate fi citit automat, dacă:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Prelucrarea are la bază consimțământul dumneavoastră sau un contract;</li>
            <li>Prelucrarea este realizată prin mijloace automate;</li>
            <li>Transferul este tehnic posibil.</li>
          </ul>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">Dreptul la opoziție</h3>

          <p className="mb-4">
            Puteți să vă opuneți oricând prelucrării datelor, dacă aceasta se bazează pe interesul nostru legitim, și
            considerați că drepturile și libertățile dumneavoastră prevalează.
          </p>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">Dreptul de a nu face obiectul unei decizii automate</h3>

          <p className="mb-2">
            Aveți dreptul de a nu face obiectul unei decizii individuale bazate exclusiv pe prelucrarea automată
            (inclusiv crearea de profiluri) care produce efecte juridice sau vă afectează semnificativ. Acest drept nu
            se aplică dacă decizia:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Este necesară pentru încheierea sau executarea unui contract;</li>
            <li>Este autorizată prin lege;</li>
            <li>Se bazează pe consimțământul dumneavoastră explicit.</li>
          </ul>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">Reclamații</h3>

          <p className="mb-4">
            Aveți dreptul de a depune o plângere cu privire la prelucrarea datelor dumneavoastră cu caracter personal și
            vă asigurăm că vom depune toate eforturile pentru a rezolva orice probleme într-un mod rezonabil.
          </p>

          <p className="mb-4">
            Ne puteți contacta prin e-mail la adresa{' '}
            <a href="mailto:contact@athletepath.pro" className="text-blue-600 hover:underline">
              contact@athletepath.pro
            </a>
            . Promitem să răspundem oricăror solicitări valabile în maximum 30 de zile, cu excepția cazului în care
            acest lucru este deosebit de complicat sau dacă ați făcut mai multe solicitări, caz în care vă vom răspunde
            în maximum 60 de zile, cu informațiile dvs. în mod corespunzător.
          </p>

          <p className="mb-4">
            Dacă nu sunteți mulțumit de modul în care gestionăm solicitarea dumneavoastră, aveți dreptul de a depune o
            plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP),
            autoritatea competentă din România în domeniul protecției datelor:
          </p>

          <div className="pl-6 mb-4">
            <p className="mb-1">Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal</p>
            <p className="mb-1">Adresa: Bulevardul General Gheorghe Magheru nr. 28-30, Sector 1, București, România</p>
            <p className="mb-1">E-mail: anspdcp@dataprotection.ro</p>
            <p className="mb-1">Telefon: +40 318 059 211 / +40 318 059 212</p>
            <p className="mb-1">
              Website:{' '}
              <a href="http://www.dataprotection.ro" className="text-blue-600 hover:underline">
                www.dataprotection.ro
              </a>
            </p>
          </div>
        </div>
      </section>

      <section id="modificari" className="mb-8">
        <h2 className="font-semibold mb-4">Modificări ale acestei politici</h2>

        <p className="mb-4">
          Ne rezervăm dreptul de a aduce modificări acestei Politici privind protecția datelor cu caracter personal în
          orice moment prin notificarea utilizatorilor pe această pagină sau – în măsura în care este posibil din punct
          de vedere tehnic și legal – trimițând o notificare utilizatorilor prin orice informație de contact
          disponibilă. Este recomandat să verificați frecvent această pagină, referindu-vă la data ultimei modificări
          enumerată sub titlu.
        </p>

        <p className="mb-4">
          Dacă modificările afectează activitățile de prelucrare efectuate pe baza consimțământului d-voastră, vom
          colecta un nou consimțământ de la Utilizator, dacă este necesar.
        </p>
      </section>

      <section id="contact" className="mb-8">
        <h2 className="font-semibold mb-4">Contact</h2>

        <p className="mb-4">
          Suntem întotdeauna deschiși să aflăm gândurile și opiniile dumneavoastră și să vă oferim orice informații
          suplimentare de care aveți nevoie cu privire la prelucrarea datelor dumneavoastră cu caracter personal. Dacă
          aveți întrebări cu privire la conținutul acestui document sau doriți să vă exercitați drepturile, vă rugăm să
          nu ezitați să ne contactați prin e-mail la adresa noastră:{' '}
          <a href="mailto:contact@athletepath.pro" className="text-blue-600 hover:underline">
            contact@athletepath.pro
          </a>
        </p>
      </section>
    </div>
  )
}
