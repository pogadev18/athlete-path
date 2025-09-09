import type { Metadata } from 'next'

import { applicationName } from '@/app-config'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `${applicationName} | Termene și Condiții`
  }
}

export default function TermsAndConditions() {
  return (
    <div className="container py-10 m:max-w-[700px] m-auto">
      <section className="mb-12">
        <h1 className="mb-6">Termene și Condiții</h1>

        <p className="text-gray-500 mb-8">Ultima actualizare: 14.08.2025</p>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <h2 className="text-lg font-semibold mb-3 text-blue-900">Structura documentului</h2>
          <p className="text-blue-800 mb-4">Acest document conține două seturi de termene și condiții:</p>
          <ul className="list-disc pl-6 space-y-2 text-blue-800">
            <li>
              <strong>Termene și Condiții Generale</strong> - Aplicabile tuturor utilizatorilor platformei
            </li>
            <li>
              <strong>Termene și Condiții pentru Sportivi</strong> - Aplicabile sportivilor care creează conturi și
              lansează campanii
            </li>
          </ul>
        </div>

        <h2 className="text-xl font-bold mb-6 text-blue-900 border-b-2 border-blue-200 pb-2">
          PARTEA I: TERMENE ȘI CONDIȚII GENERALE
        </h2>
      </section>

      <section id="introducere" className="mb-8">
        <h2 className="font-semibold mb-4">1. Introducere</h2>

        <p className="mb-4">
          Bun venit pe platforma oficială Athlete Path, operată de ASOCIAȚIA ATHLETE PATH. Aceste Termene și Condiții
          („Termene") guvernează utilizarea site-ului nostru web, https://athletepath.pro, precum și a serviciilor
          oferite prin intermediul acestuia, inclusiv, dar fără a se limita la: publicarea de campanii de tip
          crowdfunding pentru sportivi, interacțiunea cu profilurile sportivilor, realizarea de susțineri financiare și
          accesul la informații despre progresul campaniilor („Servicii").
        </p>
        <p className="mb-4">
          Te rugăm să citești cu atenție aceste Termene înainte de a utiliza site-ul nostru. Prin accesarea sau
          utilizarea platformei și a serviciilor, confirmi că ai citit, ai înțeles și ești de acord cu aceste Termene.
          Dacă nu ești de acord cu oricare dintre prevederile prezentate, te rugăm să nu utilizezi platforma Athlete
          Path.
        </p>
        <p className="mb-4">
          Putem actualiza periodic aceste Termene pentru a reflecta modificările aduse serviciilor noastre sau
          obligațiilor legale aplicabile. Orice modificări vor fi publicate pe această pagină, iar continuarea
          utilizării platformei după publicarea actualizărilor constituie acceptarea noilor versiuni ale Termenelor.
        </p>
      </section>

      <section id="cine-suntem" className="mb-8">
        <h2 className="font-semibold mb-4">2. Cine suntem</h2>

        <p className="mb-4">
          Această platformă este operată de ASOCIAȚIA ATHLETE PATH,o asociație românească înregistrată cu sediul în
          Cluj-Napoca, Aleea Azuga nr. 3, Et. 3, Ap. 40, având Cod Unic de Înregistrare 52385376. Athlete Path este un
          ecosistem digital dedicat susținerii tinerilor sportivi prin campanii de crowdfunding transparente, care
          conectează sportivii cu susținători și investitori interesați să contribuie la dezvoltarea carierei lor.
        </p>
        <p className="mb-4">
          Pentru întrebări legate de aceste Termene, serviciile oferite sau modul în care sunt prelucrate datele tale,
          ne poți contacta oricând la adresa de e-mail: contact@athletepath.pro.
        </p>
      </section>

      <section id="definitii" className="mb-8">
        <h2 className="font-semibold mb-4">3. Definiții</h2>

        <p className="mb-2">
          În contextul prezentelor Termene și Condiții, următorii termeni vor avea înțelesurile de mai jos:
        </p>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li>
            <strong>Platformă / Website</strong> – Platforma digitală disponibilă la adresa https://athletepath.pro,
            operată de ASOCIAȚIA ATHLETE PATH, prin intermediul căreia utilizatorii pot accesa informații, consulta
            profilurile sportivilor și contribui financiar la campaniile acestora.
          </li>
          <li>
            <strong>Athlete Path / Noi</strong> – Denumirea comercială sub care ASOCIAȚIA ATHLETE PATH își desfășoară
            activitatea de operare a platformei de tip crowdfunding pentru susținerea tinerilor sportivi.
          </li>
          <li>
            <strong>Utilizator / Susținător / Tu</strong> – Orice persoană fizică care a împlinit vârsta de 18 ani sau
            persoană juridică ce accesează platforma și/sau utilizează serviciile oferite de Athlete Path.
          </li>
          <li>
            <strong>Servicii</strong> – Toate funcționalitățile și acțiunile puse la dispoziție prin intermediul
            platformei Athlete Path, inclusiv dar fără a se limita la:
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Crearea unui cont de utilizator</li>
              <li>Accesarea și susținerea campaniilor sportivilor</li>
              <li>Vizualizarea profilurilor sportivilor</li>
              <li>Comunicarea actualizărilor despre progresul campaniilor</li>
            </ul>
          </li>
          <li>
            <strong>Campanie</strong> – Proiect individual publicat pe platformă de către un sportiv înregistrat, prin
            care acesta își prezintă obiectivele și nevoile de susținere financiară pentru dezvoltarea carierei
            sportive.
          </li>
          <li>
            <strong>Susținere / Contribuție</strong> – Plată efectuată voluntar de către un Utilizator în cadrul unei
            campanii, cu scopul de a sprijini direct un sportiv. Nu este considerată donație în sens caritabil. Suma
            minimă acceptată este de 5 EUR.
          </li>
          <li>
            <strong>Sportiv</strong> – Persoană fizică activă în domeniul sportului, care a completat formularul de
            înscriere și și-a creat un profil public pe platforma Athlete Path în vederea lansării unei campanii de
            susținere.
          </li>
          <li>
            <strong>Procesator de Plăți</strong> – Platforma terță autorizată (ex: Stripe) utilizată de Athlete Path
            pentru procesarea plăților online într-un mod securizat și conform cu cerințele GDPR.
          </li>
          <li>
            <strong>Date cu Caracter Personal</strong> – Orice informații privind o persoană fizică identificată sau
            identificabilă, conform Regulamentului (UE) 2016/679 (GDPR), incluzând dar fără a se limita la: nume, adresă
            de e-mail, vârstă, sport practicat, date de plată sau preferințe de utilizare.
          </li>
          <li>
            <strong>Termene și Condiții / Acord</strong> – Prezentul document care reglementează relația contractuală
            dintre ASOCIAȚIA ATHLETE PATH și orice Utilizator al platformei.
          </li>
        </ul>
      </section>

      <section id="functionalitati" className="mb-8">
        <h2 className="font-semibold mb-4">4. Funcționalitățile Platformei</h2>

        <p className="mb-4">
          Athlete Path este o platformă inovatoare de tip crowdfunding care facilitează susținerea tinerilor sportivi
          români. Toate procesele sunt ghidate de transparență, etică și responsabilitate față de fondurile colectate.
          În această etapă, utilizarea platformei nu implică crearea unui cont – toate interacțiunile se desfășoară
          manual, urmând o procedură atent verificată de echipa Athlete Path.
        </p>

        <div className="mb-6">
          <h3 className=" mb-3">4.1. Pentru Sportivi</h3>

          <p className="mb-4">
            Athlete Path oferă sportivilor oportunitatea de a-și promova obiectivele și de a lansa campanii pentru
            atragerea de fonduri. Însă nu orice sportiv este automat eligibil. Procesul este selectiv și riguros.
          </p>

          <h3 className=" mb-3">Criterii și proces de selecție:</h3>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>
              Sportivii trebuie să aibă, în general, minimum 9 ani (cu excepții pentru discipline sportive unde vârsta
              competițională este mai mică, ex: gimnastică).
            </li>
            <li>
              Înscrierea și administrarea campaniei se face prin intermediul părinților sau tutorilor legali, care își
              exprimă acordul expres privind participarea pe platformă.
            </li>
            <li>Fiecare sportiv trece printr-un proces de verificare înainte de aprobare.</li>
            <li>Sportivii primesc sprijin în structurarea campaniei și în înțelegerea procedurii de decontare.</li>
          </ul>

          <div id="money-use">
            <h3 className="mb-3">Desfășurarea campaniilor:</h3>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>După ce sportivul este acceptat, campania sa este publicată pe site.</li>
              <li>
                Fondurile nu intră direct în posesia sportivului; toți banii sunt încasați de către ASOCIAȚIA ATHLETE
                PATH, iar decontarea se face doar pe baza unor justificări clare (facturi sau documente relevante).
              </li>
              <li>
                Echipa Athlete Path verifică validitatea documentelor și aprobă plățile dacă acestea sunt în concordanță
                cu obiectivele campaniei.
              </li>
              <li>
                Sportivii sunt responsabili pentru furnizarea de dovezi privind utilizarea fondurilor, care sunt afișate
                pe platformă. Momentan acest proces este manual, dar va fi automatizat în viitor.
              </li>
              <li>
                Este strict interzisă utilizarea platformei Athlete Path în scopuri ilegale, de manipulare sau spălare
                de bani. Ne rezervăm dreptul de a bloca orice campanie suspectă și de a colabora cu autoritățile
                competente.
              </li>
            </ul>
          </div>
        </div>

        <div className="mb-6">
          <h3 className=" mb-3">4.2. Pentru susținători</h3>

          <p className="mb-4">
            Susținătorii sunt persoane care aleg să contribuie financiar la dezvoltarea carierei unui sportiv prin
            platforma Athlete Path. Nu este necesară crearea unui cont pentru a susține o campanie.
          </p>

          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Oricine poate contribui la o campanie activă prin efectuarea unei susțineri minime de 5 EUR.</li>
            <li>
              Susținerea nu este o donație în sens caritabil și nu oferă drepturi asupra performanței sportivului.
            </li>
          </ul>

          <h3 className=" mb-3">Transparență și etică:</h3>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Athlete Path publică actualizări regulate despre progresul campaniilor și utilizarea fondurilor.</li>
            <li>
              În cazul în care un sportiv nu prezintă dovezi privind utilizarea fondurilor sau obiectivul nu mai poate
              fi îndeplinit, platforma își rezervă dreptul de a anula campania.
            </li>
            <li>
              Pentru a utiliza serviciile Athlete Path și a susține o campanie, trebuie să ai minimum 18 ani și
              capacitate deplină de exercițiu. Prin efectuarea unei susțineri, declari că acționezi în nume propriu și
              că ești autorizat să folosești mijlocul de plată utilizat.
            </li>
          </ul>
        </div>
      </section>

      <section id="raspundere" className="mb-8">
        <h2 className="font-semibold mb-4">5. Răspunderea Sportivilor și a Platformei Athlete Path</h2>

        <p className="mb-4">
          Platforma Athlete Path funcționează ca un intermediar de încredere între sportivii selectați și susținătorii
          acestora, facilitând colectarea de fonduri pentru obiective clar definite în campaniile publicate. Pentru
          asigurarea integrității procesului, sunt stabilite responsabilități ferme atât pentru sportivi (prin părinți
          sau tutori), cât și pentru echipa Athlete Path.
        </p>

        <div className="mb-6">
          <h3 className=" mb-3">5.1. Obligațiile Sportivilor (prin părinți/tutori legali)</h3>

          <ol className="list-decimal pl-6 mb-4 space-y-2">
            <li>
              Acuratețea informațiilor – Sportivii și tutorii lor sunt responsabili pentru furnizarea de informații
              corecte, complete și actuale.
            </li>
            <li>
              Furnizarea de documente justificative – După colectarea fondurilor, sportivii au obligația de a transmite
              dovezi clare privind utilizarea banilor.
            </li>
            <li>
              Raportarea progresului – Sportivii se angajează să actualizeze periodic platforma cu informații privind
              progresul sportiv.
            </li>
            <li>
              Comunicarea în caz de modificări – Dacă un obiectiv nu mai poate fi atins, sportivul are obligația de a
              informa în timp util echipa Athlete Path.
            </li>
            <li>
              Acordul tutorelui legal – Pentru sportivii minori, înscrierea este condiționată de acordul scris al
              părintelui sau tutorelui legal.
            </li>
          </ol>
        </div>

        <div className="mb-6">
          <h3 className=" mb-3">5.2. Obligațiile și Limitările Platformei Athlete Path</h3>

          <ol className="list-decimal pl-6 mb-4 space-y-2">
            <li>
              Validarea campaniilor – Athlete Path își rezervă dreptul de a aproba, respinge sau suspenda orice
              campanie.
            </li>
            <li>
              Verificarea documentelor – Echipa Athlete Path va analiza toate documentele de decont transmise de
              sportivi.
            </li>
            <li>
              Utilizarea fondurilor – Toate fondurile colectate sunt încasate de ASOCIAȚIA ATHLETE PATH și nu sunt
              transferate direct sportivilor.
            </li>
            <li>
              Anularea campaniilor – În cazul în care o campanie este anulată, platforma va redirecționa fondurile sau
              permite rambursarea contribuției.
            </li>
            <li>
              Fraudă sau comportament incorect – În cazul suspiciunilor de fraudă, Athlete Path poate suspenda campania
              și iniția o investigație internă.
            </li>
          </ol>
        </div>

        <div className="mb-6">
          <h3 className=" mb-3">5.3. Limitarea răspunderii</h3>

          <p className="mb-4">
            Athlete Path nu garantează succesul sportivilor sau atingerea obiectivelor menționate în campanii.
            Susținerea financiară reprezintă un act de sprijin pentru dezvoltarea carierei sportive, fără promisiunea
            unui rezultat sau a unei contraprestații.
          </p>

          <p className="mb-2">Platforma nu poate fi trasă la răspundere pentru:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Întârzieri sau imposibilitatea atingerii obiectivelor sportive</li>
            <li>Erori sau omisiuni în declarațiile publice ale sportivilor</li>
            <li>Probleme tehnice temporare care pot afecta accesul la platformă</li>
          </ul>
        </div>
      </section>

      <section id="plati" className="mb-8">
        <h2 className="font-semibold mb-4">6. Plăți și Procesator de Plăți</h2>

        <p className="mb-4">
          Athlete Path colaborează cu un procesator de plăți terț, Stripe, pentru a asigura colectarea contribuțiilor
          într-un mod sigur, rapid și conform cu reglementările legale în vigoare.
        </p>

        <div className="mb-6">
          <h3 className=" mb-3">6.1. Modalitatea de plată</h3>

          <p className="mb-4">
            Susținerea unei campanii se face exclusiv online, prin intermediul integrării cu Stripe, un serviciu de
            plăți recunoscut internațional.
          </p>
          <p className="mb-4">
            Athlete Path nu colectează și nu stochează date bancare sau detalii despre cardurile utilizatorilor. Toate
            informațiile sensibile sunt procesate direct de Stripe, în mediu criptat și securizat.
          </p>
        </div>

        <div className="mb-6">
          <h3 className=" mb-3">6.2. Moneda tranzacției</h3>

          <p className="mb-4">
            Sumele afișate pe platformă sunt exprimate în EUR, pentru a facilita o prezentare unitară a obiectivelor de
            finanțare.
          </p>
          <p className="mb-4">
            Tranzacția se realizează în RON (Lei), la cursul de schimb aplicat de banca emitentă a cardului utilizat sau
            de Stripe, după caz. Valoarea finală debitată poate varia ușor în funcție de cursul valutar și eventualele
            comisioane bancare.
          </p>
        </div>

        <div className="mb-6">
          <h3 className=" mb-3">6.3. Comisioane</h3>

          <p className="mb-4">
            Athlete Path nu percepe comisioane suplimentare de la susținători pentru procesarea plăților. Comisioanele
            bancare sau cele impuse de Stripe sunt incluse în sistemul de operare al platformei.
          </p>
          <p className="mb-4">
            Un procent de 20% din totalul sumelor colectate este reținut de către Athlete Path pentru acoperirea
            costurilor operaționale, verificărilor și gestionării platformei. Restul de 80% este direcționat către
            sportiv, printr-un proces de decontare reglementat și documentat.
          </p>
        </div>

        <div className="mb-6">
          <h3 className=" mb-3">6.4. Siguranța plăților</h3>

          <p className="mb-4">
            Stripe este certificat conform standardului internațional PCI DSS (Payment Card Industry Data Security
            Standard) și utilizează cele mai avansate măsuri de criptare pentru protejarea tranzacțiilor.
          </p>
          <p className="mb-4">
            Athlete Path monitorizează constant integritatea tehnică a platformei și colaborează exclusiv cu furnizori
            care respectă cele mai înalte standarde de securitate.
          </p>
        </div>
      </section>

      <section id="returnare" className="mb-8">
        <h2 className="font-semibold mb-4">7. Politica de Returnare și Anulare a Campaniilor</h2>

        <p className="mb-4">
          Athlete Path este o platformă care funcționează pe baza încrederii reciproce între sportivi și susținători.
          Din acest motiv, gestionarea fondurilor, anularea campaniilor și posibilitatea de rambursare sunt tratate cu
          maximă responsabilitate și transparență.
        </p>

        <div className="mb-6">
          <h3 className=" mb-3">7.1. Principiul general – fondurile nu sunt returnabile</h3>

          <p className="mb-4">
            Contribuțiile realizate prin intermediul platformei nu reprezintă donații caritabile, ci susțineri
            financiare pentru atingerea unui obiectiv sportiv concret. Acestea sunt considerate plăți nerambursabile în
            mod implicit.
          </p>
        </div>

        <div className="mb-6">
          <h3 className=" mb-3">7.2. Anularea unei campanii</h3>

          <p className="mb-2">În cazul în care o campanie activă:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>nu mai poate fi continuată,</li>
            <li>nu a fost dusă la îndeplinire,</li>
            <li>nu s-au transmis dovezile de utilizare a fondurilor într-un termen rezonabil,</li>
          </ul>

          <p className="mb-4">
            Athlete Path își rezervă dreptul de a anula campania și de a decide, în acord cu susținătorii, modul de
            redistribuire a fondurilor.
          </p>

          <p className="mb-2">Varianta implicită aplicabilă:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>
              Fondurile colectate vor fi redirecționate către un alt sportiv eligibil, cu notificarea în prealabil a
              susținătorilor implicați.
            </li>
            <li>
              Sportivii care nu transmit dovezi privind utilizarea fondurilor pot pierde definitiv dreptul de a mai
              desfășura campanii pe platformă.
            </li>
          </ul>
        </div>

        <div className="mb-6">
          <h3 className=" mb-3">7.3. Rambursarea contribuțiilor</h3>

          <p className="mb-4">
            Deși fondurile sunt, în mod obișnuit, nerambursabile, Athlete Path permite rambursarea contribuțiilor în
            următoarele situații excepționale:
          </p>

          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>
              Campania este anulată înainte de utilizarea fondurilor, iar susținătorul optează pentru returnare în locul
              redirecționării către alt sportiv.
            </li>
            <li>Există suspiciuni sau dovezi clare de fraudă, manipulare sau utilizare abuzivă a fondurilor.</li>
            <li>
              Sportivul sau tutorele său solicită anularea campaniei în mod voluntar, fără utilizarea fondurilor, și
              acceptă restituirea sumelor.
            </li>
          </ul>
        </div>

        <div className="mb-6">
          <h3 className=" mb-3">7.4. Transparență în comunicare</h3>

          <p className="mb-2">Athlete Path se angajează să:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>
              Comunice deschis și proactiv în legătură cu orice anulare de campanie sau redirecționare a fondurilor.
            </li>
            <li>Oferă susținătorilor alegerea explicită, în anumite cazuri, între redirecționare și rambursare.</li>
            <li>
              Publice rapoarte privind fondurile colectate, utilizate și redistribuite, pentru a păstra un climat de
              încredere și responsabilitate.
            </li>
          </ul>
        </div>
      </section>

      <section id="proprietate" className="mb-8">
        <h2 className="font-semibold mb-4">8. Proprietate Intelectuală</h2>

        <p className="mb-4">
          Tot conținutul disponibil prin intermediul site-ului https://athletepath.pro, precum și orice material
          furnizat în cadrul campaniilor publicate, al activităților de comunicare sau promovare realizate de Athlete
          Path, este protejat de legislația în vigoare privind drepturile de autor și drepturile conexe.
        </p>

        <div className="mb-6">
          <h3 className=" mb-3">8.1. Drepturi asupra conținutului platformei</h3>

          <p className="mb-2">
            Sunt considerate proprietate exclusivă a ASOCIAȚIA ATHLETE PATH, toate materialele originale create sau
            utilizate în legătură cu funcționarea platformei, inclusiv dar fără a se limita la:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Structura, designul și elementele grafice ale website-ului</li>
            <li>Logo-ul, denumirea comercială și elementele de identitate vizuală</li>
            <li>Texte, articole, bannere, descrieri de campanii și ghiduri informative</li>
            <li>
              Materiale video, imagini, ilustrații, grafică originală sau alte creații publicate de echipa Athlete Path
            </li>
          </ul>
        </div>

        <div className="mb-6">
          <h3 className=" mb-3">8.2. Conținut furnizat de părinți / tutori (inclusiv fotografii)</h3>

          <p className="mb-4">
            Prin urcarea sau furnizarea de conținut (texte, imagini, videoclipuri, descrieri etc.) în scopul publicării
            unei campanii, părinții sau tutorii sportivilor declară că:
          </p>

          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>
              dețin drepturile asupra conținutului respectiv sau au permisiunea legală de a-l utiliza în numele
              minorului;
            </li>
            <li>
              acceptă ca materialele furnizate să fie utilizate de Athlete Path în scopuri de promovare a campaniei,
              marketing general, comunicare cu susținătorii și informare publică privind progresul sportivului.
            </li>
          </ul>
        </div>

        <div className="mb-6">
          <h3 className=" mb-3">8.3. Încălcarea drepturilor</h3>

          <p className="mb-4">
            Orice utilizare neautorizată a elementelor de proprietate intelectuală aparținând ASOCIAȚIA ATHLETE PATH
            poate atrage răspunderea civilă și/sau penală, precum și interzicerea accesului la platformă.
          </p>
          <p className="mb-4">
            Dacă o persoană consideră că un material publicat pe platformă aduce atingere drepturilor sale de autor sau
            altor drepturi de proprietate intelectuală, poate transmite o notificare în scris la adresa
            contact@athletepath.pro, incluzând dovezi relevante privind calitatea de titular al dreptului încălcat.
          </p>
        </div>
      </section>

      <section id="protectie-date" className="mb-8">
        <h2 className="font-semibold mb-4">9. Protecția Datelor cu Caracter Personal</h2>

        <p className="mb-4">
          Athlete Path prelucrează datele tale cu caracter personal în conformitate cu Regulamentul (UE) 2016/679
          (GDPR), Legea nr. 190/2018 și practicile interne de protecție a datelor.
        </p>
        <p className="mb-4">
          Prin utilizarea platformei noastre, recunoști că anumite informații personale pot fi colectate și prelucrate
          în contextul desfășurării activităților de susținere a campaniilor publice și a gestionării relației cu
          sportivii și susținătorii acestora.
        </p>
        <p className="mb-4">
          Nu stocăm și nu avem acces la detaliile cardurilor bancare. Toate plățile online sunt procesate în siguranță
          prin Stripe, în conformitate cu standardele proprii ale acestuia de securitate și confidențialitate.
        </p>
        <p className="mb-4">
          Pentru orice întrebări sau solicitări legate de protecția datelor cu caracter personal, ne poți contacta la
          adresa: contact@athletepath.pro
        </p>
      </section>

      <section id="incetare" className="mb-8">
        <h2 className="font-semibold mb-4">10. Încetarea utilizării</h2>

        <p className="mb-4">
          Poți înceta utilizarea platformei Athlete Path în orice moment, fără a fi necesară o notificare prealabilă.
          Încetarea utilizării nu te exonerează de obligațiile asumate anterior, inclusiv cele aferente susținerilor
          efectuate în cadrul campaniilor deja lansate.
        </p>
        <p className="mb-2">
          Athlete Path își rezervă dreptul de a suspenda sau întrerupe permanent accesul tău la platformă și/sau la
          funcționalitățile disponibile, în următoarele situații:
        </p>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li>Încălcarea oricărei prevederi din aceste Termene și Condiții</li>
          <li>
            Comportament abuziv, fraudulos sau care aduce prejudicii sportivilor, susținătorilor, părinților,
            partenerilor sau echipei Athlete Path
          </li>
          <li>Utilizarea incorectă sau abuzivă a platformei sau a sistemului de plăți</li>
          <li>Cerințe legale, ordin judecătoresc sau reglementări obligatorii</li>
        </ul>
      </section>

      <section id="lege" className="mb-8">
        <h2 className="font-semibold mb-4">11. Legea Aplicabilă și dispoziții finale</h2>

        <p className="mb-4">
          Aceste Termene și Condiții sunt guvernate de și vor fi interpretatei în conformitate cu legislația din
          România, inclusiv, dar fără a se limita la, normele privind protecția consumatorilor și protecția datelor cu
          caracter personal.
        </p>
        <p className="mb-4">
          Orice dispută apărută din sau în legătură cu interpretarea, valabilitatea, executarea ori încetarea
          prezentului Acord va fi soluționată pe cale amiabilă. În cazul în care soluționarea amiabilă nu este posibilă,
          litigiul va fi înaintat instanțelor competente din România, conform regulilor de jurisdicție aplicabile.
        </p>
        <p className="mb-4">
          Ne rezervăm dreptul de a actualiza sau modifica aceste Termene și Condiții în orice moment. Modificările vor
          produce efecte din momentul publicării pe site. Încurajăm utilizatorii să verifice periodic această pagină și
          să consulte data ultimei actualizări afișată în partea de sus a documentului.
        </p>
      </section>

      <section id="contact" className="mb-8">
        <h2 className="font-semibold mb-4">12. Contact</h2>

        <p className="mb-2">Pentru orice întrebări despre termenii și condițiile platformei, ne poți contacta la:</p>
        <ul className="list-disc pl-6 mb-4">
          <li>
            Email:{' '}
            <a href="mailto:contact@athletepath.pro" className="text-blue-600 hover:underline">
              contact@athletepath.pro
            </a>
          </li>
        </ul>
      </section>

      {/* Athletes-specific Terms and Conditions */}
      <div className="mt-16 pt-8 border-t-4 border-green-200">
        <h2 className="text-xl font-bold mb-6 text-green-900 border-b-2 border-green-200 pb-2">
          PARTEA II: TERMENE ȘI CONDIȚII PENTRU SPORTIVI
        </h2>

        <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-semibold mb-3 text-green-900">Important pentru sportivi</h3>
          <p className="text-green-800">
            Dacă ești sportiv și îți creezi un cont pentru a lansa o campanie, te rugăm să consulți și această secțiune
            dedicată sportivilor, în plus față de Termenele și Condițiile Generale de mai sus.
          </p>
        </div>

        <section id="crearea-contului-sportiv" className="mb-8">
          <h2 className="font-semibold mb-4">4.3. Crearea și Administrarea Contului de Sportiv</h2>

          <p className="mb-4">
            Pentru a beneficia de toate funcționalitățile platformei Athlete Path și a lansa o campanie de susținere,
            este necesar ca sportivul să își creeze un cont personal. Acest cont permite publicarea unui profil,
            încărcarea de materiale, urmărirea progresului campaniei și comunicarea cu echipa platformei.
          </p>

          <div className="mb-6">
            <h3 className="mb-3">4.3.1. Cine poate crea un cont</h3>

            <p className="mb-4">
              Contul poate fi creat de orice persoană activă în domeniul sportului, cu respectarea următoarelor
              condiții:
            </p>

            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>
                <strong>Vârsta minimă standard este de 16 ani.</strong> Pentru sportivii sub 18 ani este necesar acordul
                scris al unui părinte sau tutore legal. Acesta trebuie să ofere o adresă de e-mail și un număr de
                telefon de contact.
              </li>
              <li>
                <strong>Prin excepție</strong>, sportivii cu vârsta sub 16 ani pot fi acceptați pe platformă, cu
                condiția ca întregul cont să fie administrat exclusiv de către părintele sau tutorele legal. Toate
                interacțiunile cu platforma, încărcarea de materiale, completarea informațiilor și comunicarea se vor
                face prin intermediul adultului responsabil.
              </li>
              <li>Sportivul trebuie să practice un sport în mod activ.</li>
            </ul>

            <p className="mb-4">
              Pentru sportivii minori, părintele sau tutorele legal trebuie să își exprime acordul explicit, iar acesta
              va fi notificat prin e-mail cu privire la orice activitate a contului minorului. În plus, părintele va
              trebui să confirme acordul pentru participarea sportivului la filmări și utilizarea materialelor vizuale
              în scopuri promoționale.
            </p>

            <p className="mb-4">
              Ne rezervăm dreptul de a solicita dovezi despre identitate, vârstă sau activitatea sportivă, atunci când
              este necesar pentru validarea profilului.
            </p>
          </div>

          <div className="mb-6">
            <h3 className="mb-3">4.3.2. Ce date sunt necesare la înregistrare</h3>

            <p className="mb-4">La crearea contului, sportivul trebuie să completeze următoarele informații:</p>

            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Adresă de e-mail și parolă</li>
              <li>Nume complet</li>
              <li>Data nașterii</li>
              <li>Număr de telefon</li>
              <li>Sportul practicat</li>
              <li>Orașul de reședință</li>
              <li>Clubul sportiv</li>
            </ul>

            <div className="mb-4">
              <strong>Pentru minorii sub 18 ani:</strong>
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>Se solicită și datele de contact ale părintelui/tutorelui</li>
                <li>
                  Este necesar consimțământul acestuia pentru participarea pe platformă și pentru prelucrarea datelor
                  personale
                </li>
              </ul>
            </div>

            <p className="mb-4">
              Toate datele oferite trebuie să fie reale și corecte. Dacă observăm date false, contul poate fi suspendat
              sau șters.
            </p>
          </div>

          <div className="mb-6">
            <h3 className="mb-3">4.3.3. Acceptarea termenilor și protecția datelor</h3>

            <p className="mb-4">Prin finalizarea procesului de înregistrare:</p>

            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>
                Sportivul (sau părintele/tutorele) confirmă că este de acord cu aceste Termene și Condiții și cu
                Politica de Confidențialitate;
              </li>
              <li>
                În cazul minorilor, formularul de consimțământ este pus la dispoziție direct în platformă în timpul
                înregistrării și trebuie citit și acceptat prin bifarea unei căsuțe dedicate (checkbox).
              </li>
            </ul>

            <p className="mb-4">
              Contul nu va fi activat complet și nu va fi publicat până nu sunt primite toate documentele necesare.
            </p>
          </div>

          <div className="mb-6">
            <h3 className="mb-3">4.3.4. Completarea profilului</h3>

            <p className="mb-4">După activare, sportivul are acces la zona de profil. Aici poate adăuga:</p>

            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>O fotografie de profil</li>
              <li>Informații personale și de contact</li>
              <li>Istoricul competițiilor și rezultatele obținute (se pot adăuga mai multe realizări)</li>
              <li>Până la 3 fotografii și un videoclip reprezentativ</li>
              <li>
                Răspunsuri la cel puțin 9 din cele 18 întrebări predefinite despre povestea personală, motivație,
                inspirație etc.
              </li>
            </ul>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
              <p className="text-yellow-800">
                <strong>Important:</strong> Profilul nu este vizibil automat pe site. Va deveni public doar după
                verificarea și aprobarea de către echipa Athlete Path.
              </p>
            </div>

            <p className="mb-4">
              Sportivii pot conecta conturile lor de Instagram la platformă pentru a adăuga mai multe fotografii și
              materiale vizuale relevante pentru campania lor. Prin conectarea acestor conturi, sportivii își dau
              acordul pentru ca materialele respective să fie utilizate în scopuri promoționale, conform Politicii de
              Confidențialitate.
            </p>
          </div>

          <div className="mb-6">
            <h3 className="mb-3">4.3.5. Reguli de folosire a contului</h3>

            <p className="mb-4">
              Sportivul se obligă să folosească platforma în mod responsabil, pentru scopurile pentru care a fost
              creată. Nu este permis:
            </p>

            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Să se ofere informații false</li>
              <li>Să fie transferat contul altei persoane</li>
              <li>Să se folosească contul pentru scopuri comerciale, politice sau ilegale</li>
            </ul>

            <p className="mb-4">Athlete Path își rezervă dreptul de a bloca sau dezactiva un cont dacă:</p>

            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Sunt încălcate regulile platformei</li>
              <li>Nu sunt trimise documentele cerute</li>
              <li>Există suspiciuni de fraudă sau comportament incorect</li>
            </ul>
          </div>

          <div className="mb-6">
            <h3 className="mb-3">4.3.6. Procesul de Aprobare al Contului și Verificări Manuale</h3>

            <p className="mb-4">
              Indiferent de statutul sportivului, ultima etapă de activare a contului va implica verificarea manuală de
              către echipa Athlete Path. În cazul sportivilor minori, un membru al echipei va contacta telefonic
              părintele sau tutorele legal pentru a confirma acordul acestora privind participarea sportivului la
              platformă și la campaniile de crowdfunding. Acesta este un pas obligatoriu pentru a garanta că părinții
              sunt pe deplin informați și de acord cu implicarea minorului.
            </p>

            <p className="mb-4">De asemenea, profilul și campania vor fi respinse în următoarele cazuri:</p>

            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Prezentarea unor imagini sau videoclipuri indecente, inadecvate sau de calitate slabă.</li>
              <li>Utilizarea unui email dubios sau greu de verificat.</li>
              <li>Furnizarea unui număr de telefon care nu poate fi contactat.</li>
              <li>Lipsa acordului explicit al părintelui sau tutorelui pentru sportivii minori.</li>
            </ul>

            <p className="mb-4">
              Aceste măsuri sunt implementate pentru a asigura integritatea și transparența procesului de lansare a
              campaniilor pe platformă.
            </p>
          </div>

          <div className="mb-6">
            <h3 className="mb-3">4.3.7. Participarea la Activități Promoționale și Media</h3>

            <p className="mb-4">
              Sportivii care utilizează platforma Athlete Path au obligația de a participa activ la filmări,
              înregistrări video și alte activități media legate de campaniile lor. Aceasta include, dar nu se limitează
              la, filmarea de videoclipuri pentru promovarea campaniilor, realizarea de sesiuni foto și înregistrări
              video care vor fi folosite în scopuri promoționale, atât pe platformă cât și pe canale externe, cum ar fi
              rețelele sociale sau materiale de marketing.
            </p>

            <p className="mb-4">
              Participarea la aceste activități reprezintă o condiție esențială pentru accesul și utilizarea platformei.
              Toate aceste activități fac parte din obligațiile contractuale ale sportivului față de Athlete Path și
              sunt necesare pentru susținerea și promovarea campaniilor de crowdfunding.
            </p>

            <p className="mb-4">
              Prin urmare, sportivii își dau acordul ca materialele generate (inclusiv fotografii, videoclipuri și
              înregistrări) să fie utilizate de Athlete Path în scopuri promoționale, marketing, și informare a
              susținătorilor. Aceste activități sunt parte integrantă a colaborării cu platforma și contribuie la
              succesul și vizibilitatea campaniilor lansate.
            </p>

            <p className="mb-4">
              Prin acceptarea acestor Termene și Condiții, sportivul (sau părintele/tutorele acestuia, în cazul
              minorilor) își exprimă acordul pentru ca platforma Athlete Path să utilizeze imaginile, videoclipurile și
              înregistrările audio ale sportivului în scopuri promoționale și publicitare, inclusiv pe rețelele sociale
              și în materialele de marketing ale platformei. Aceste materiale vor fi folosite pentru a susține și
              promova campaniile de crowdfunding. În cazul sportivilor minori, consimțământul părinților sau tutorilor
              legali este esențial.
            </p>
          </div>

          <div className="mb-6">
            <h3 className="mb-3">4.3.8. Ștergerea contului</h3>

            <p className="mb-4">
              Sportivul poate decide oricând să își șteargă contul, direct din interfața platformei sau printr-o cerere
              trimisă la adresa noastră de e-mail. Totuși:
            </p>

            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>
                Pentru a solicita ștergerea contului, este necesar ca orice campanie activă să fie finalizată. În caz
                contrar, contul nu va putea fi șters până când campania nu va fi închisă oficial.
              </li>
              <li>Campaniile deja lansate sau fondurile colectate nu sunt afectate de această decizie</li>
              <li>
                Păstrăm anumite informații pentru respectarea obligațiilor legale, conform Politicii de
                Confidențialitate
              </li>
            </ul>
          </div>
        </section>

        <section id="crearea-campaniilor" className="mb-8">
          <h2 className="font-semibold mb-4">4.4. Crearea și Publicarea Campaniilor</h2>

          <p className="mb-4">
            Platforma Athlete Path permite sportivilor înregistrați să creeze campanii de susținere prin care își
            prezintă obiectivele și nevoile financiare, cu scopul de a obține sprijin din partea comunității. Campaniile
            sunt supuse unui proces de verificare și aprobare, pentru a ne asigura că informațiile publicate sunt clare,
            reale și relevante.
          </p>

          <div className="mb-6">
            <h3 className="mb-3">4.4.1. Condiții generale pentru lansarea unei campanii</h3>

            <p className="mb-4">Pentru a putea crea o campanie, sportivul trebuie:</p>

            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>
                Să aibă un cont activ și completat corespunzător (inclusiv cu fotografie, poveste sportivă și materiale
                media);
              </li>
              <li>
                Să fie validat de echipa Athlete Path și să fi trimis, dacă este cazul, toate documentele de
                consimțământ necesare;
              </li>
              <li>Să respecte criteriul de finanțare minimă de 300 EUR, indiferent de scopul declarat al campaniei.</li>
            </ul>

            <p className="mb-4">
              Campaniile pot fi inițiate atât de sportivi majori, cât și de minori. În cazul minorilor sub 16 ani,
              campania este creată și administrată în întregime de către părintele sau tutorele legal, inclusiv
              redactarea conținutului, gestionarea documentelor și trimiterea spre aprobare.
            </p>
          </div>

          <div className="mb-6">
            <h3 className="mb-3">4.4.2. Pașii de creare a unei campanii</h3>

            <p className="mb-4">Pentru lansarea unei campanii, sportivul parcurge următorii pași:</p>

            <ol className="list-decimal pl-6 mb-4 space-y-2">
              <li>
                <strong>Completarea formularului de campanie</strong>, care include:
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>Titlul campaniei</li>
                  <li>
                    Scopul urmărit (ex: participare la o competiție, achiziție de echipamente, pregătire sportivă)
                  </li>
                  <li>Perioada de desfășurare (date de început și de sfârșit)</li>
                  <li>Obiectivul financiar total</li>
                  <li>
                    Detalierea costurilor: lista cheltuielilor estimative, pe categorii, cu sume alocate fiecărui
                    element
                  </li>
                </ul>
              </li>
              <li>
                <strong>Adăugarea unui rezumat financiar</strong>, unde sportivul trebuie să explice:
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>
                    Ce tipuri de cheltuieli vor fi acoperite (ex: transport, cazare, echipament, taxe de participare
                    etc.)
                  </li>
                  <li>Cum a fost estimat bugetul</li>
                  <li>De ce este justificată suma cerută</li>
                </ul>
              </li>
              <li>
                <strong>Salvarea campaniei</strong> – După completarea tuturor câmpurilor, campania este salvată în
                platformă în stare de „Draft". În acest stadiu, sportivul poate reveni oricând asupra conținutului
                pentru a-l edita sau îmbunătăți.
              </li>
              <li>
                <strong>Trimiterea spre aprobare</strong> – Când este pregătit, sportivul trimite campania către echipa
                Athlete Path pentru verificare și validare.
              </li>
            </ol>
          </div>

          <div className="mb-6">
            <h3 className="mb-3">4.4.3. Procesul de aprobare</h3>

            <p className="mb-4">
              Toate campaniile trec printr-un proces intern de evaluare, care poate avea următoarele rezultate:
            </p>

            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>
                <strong>Campanie aprobată</strong> – Devine vizibilă public pe platformă și poate primi susțineri.
              </li>
              <li>
                <strong>Campanie respinsă</strong> – Sportivul primește un e-mail cu motivul respingerii, împreună cu
                sugestii pentru corectare sau completare.
              </li>
            </ul>

            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
              <p className="text-red-800">
                <strong>Important:</strong> Nu toate campaniile vor fi aprobate. Decizia finală aparține echipei Athlete
                Path, care evaluează campaniile în funcție de calitatea informațiilor, relevența scopului, transparența
                bugetului și coerența generală.
              </p>
            </div>

            <p className="mb-4">
              După o respingere, sportivul are posibilitatea să editeze campania, să țină cont de observațiile primite
              și să o retrimită pentru o nouă analiză.
            </p>
          </div>

          <div className="mb-6">
            <h3 className="mb-3">4.4.4. Răspunderea sportivului</h3>

            <p className="mb-4">
              Sportivul (sau tutorele, în cazul minorilor) este responsabil pentru acuratețea informațiilor incluse în
              campanie. În mod particular, se angajează să:
            </p>

            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Furnizeze date reale, verificabile și conforme cu scopul declarat;</li>
              <li>Nu exagereze sau deformeze informațiile cu scopul de a atrage mai multe susțineri;</li>
              <li>Actualizeze campania, dacă obiectivul se modifică sau intervine un impediment;</li>
              <li>
                Trimită documente justificative privind utilizarea fondurilor, dacă acestea sunt solicitate în etapele
                ulterioare (ex. deconturi, facturi, chitanțe).
              </li>
            </ul>

            <p className="mb-4">
              Athlete Path își rezervă dreptul de a suspenda sau elimina o campanie în cazul în care există suspiciuni
              rezonabile de fraudă, informații false sau utilizare incorectă a platformei.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
