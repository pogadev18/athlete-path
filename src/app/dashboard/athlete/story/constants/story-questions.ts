export interface StoryQuestion {
  id: string;
  categoryId: string;
  questionText: string;
  placeholder?: string;
  minChars: number;
  maxChars: number;
  exampleAnswer?: string;
}

export interface StoryCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  questions: StoryQuestion[];
  requiredQuestions: number;
}

export const STORY_QUESTIONS: StoryQuestion[] = [
  // Category 1: Despre începuturi - Cum a început totul?
  {
    id: 'beginnings_1',
    categoryId: 'beginnings',
    questionText: 'Când ai realizat prima dată că sportul nu e doar o joacă, ci un vis pe care vrei să-l urmezi?',
    placeholder: 'Povestește-ne despre momentul când ai realizat că sportul este mai mult decât o distracție...',
    minChars: 100,
    maxChars: 500,
    exampleAnswer: 'Aveam 12 ani când am participat la prima mea competiție regională. Deși nu am câștigat, am simțit o adrenalină pe care nu o mai trăisem niciodată. În acel moment am înțeles că vreau să simt din nou sentimentul acela, să mă îmbunătățesc și să demonstrez că pot mai mult.'
  },
  {
    id: 'beginnings_2',
    categoryId: 'beginnings',
    questionText: 'Cine a fost prima persoană care a crezut în tine și te-a susținut?',
    placeholder: 'Descrie persoana care ți-a oferit primul sprijin în călătoria ta sportivă...',
    minChars: 100,
    maxChars: 500,
    exampleAnswer: 'Antrenorul meu de la început, domnul Popescu, a fost primul care a văzut potențialul în mine. Când toți ceilalți spuneau că sunt prea mică, el mi-a dat încredere și m-a învățat că nu mărimea contează, ci determinarea și munca constantă.'
  },
  {
    id: 'beginnings_3',
    categoryId: 'beginnings',
    questionText: 'Dacă te-ai putea întoarce în timp și ai vorbi cu tine, copilul care abia începea acest drum, ce i-ai spune?',
    placeholder: 'Ce sfat i-ai da copilului care tocmai descoperea sportul...',
    minChars: 100,
    maxChars: 500,
    exampleAnswer: 'I-aș spune să se bucure de fiecare moment, să nu se grăbească și să nu se compare cu ceilalți. Fiecare are ritmul său și drumul său. Ceea ce contează cu adevărat este să nu renunțe niciodată la visurile sale, indiferent cât de mari par.'
  },

  // Category 2: Sacrificii și obstacole - Momentele care te-au definit
  {
    id: 'challenges_1',
    categoryId: 'challenges',
    questionText: 'A fost vreun moment în cariera ta când ai simțit că totul se prăbușește? Cum ai reușit să te ridici?',
    placeholder: 'Povestește-ne despre cel mai greu moment din cariera ta și cum l-ai depășit...',
    minChars: 100,
    maxChars: 500,
    exampleAnswer: 'Anul trecut am avut o accidentare gravă înainte de competiția cea mai importantă. Medicii spuneau că nu voi mai putea concura la același nivel. Am plâns zile întregi, dar apoi am decis să lupt. Cu ajutorul fizioterapiei și a unei voințe de fier, am revenit mai puternic.'
  },
  {
    id: 'challenges_2',
    categoryId: 'challenges',
    questionText: 'Care a fost cea mai grea decizie pe care a trebuit să o iei în cariera ta sportivă?',
    placeholder: 'Descrie o decizie dificilă pe care a trebuit să o iei pentru sport...',
    minChars: 100,
    maxChars: 500,
    exampleAnswer: 'Să mă mut în alt oraș pentru a lucra cu un antrenor mai bun. A însemnat să îmi las familia și prietenii, să încep de la zero într-un mediu nou. Dar știam că doar așa pot să îmi ating potențialul maxim.'
  },
  {
    id: 'challenges_3',
    categoryId: 'challenges',
    questionText: 'Ce ai fost nevoit să sacrifici pentru a continua acest drum?',
    placeholder: 'Povestește-ne despre sacrificiile pe care le-ai făcut pentru sport...',
    minChars: 100,
    maxChars: 500,
    exampleAnswer: 'Am sacrificat multe ieșiri cu prietenii, vacanțe și momente de relaxare. În timp ce colegii mei se distrau, eu eram la antrenamente. Uneori mă întrebam dacă merită, dar fiecare progres îmi confirma că alegerea a fost corectă.'
  },
  {
    id: 'challenges_4',
    categoryId: 'challenges',
    questionText: 'Cum reușești să îți păstrezi concentrarea și motivația în momentele în care simți că ești la limită?',
    placeholder: 'Explică cum te motivezi în momentele cele mai grele...',
    minChars: 100,
    maxChars: 500,
    exampleAnswer: 'Îmi amintesc de începuturi și de cât de mult am progresat. Îmi vizualizez obiectivele și îmi spun că fiecare antrenament greu mă apropie cu un pas de ele. Ascult muzica preferată și îmi repet că sunt mai puternic decât cred.'
  },

  // Category 3: Visuri și motivație - De ce merită să lupți?
  {
    id: 'dreams_1',
    categoryId: 'dreams',
    questionText: 'Ce îți place cel mai mult la sportul pe care îl practici? Ce sentiment ai atunci când ești în competiție?',
    placeholder: 'Descrie ce te fascinează la sportul tău și cum te simți în competiție...',
    minChars: 100,
    maxChars: 500,
    exampleAnswer: 'Îmi place sentimentul de libertate și controlul pe care îl am asupra corpului meu. În competiție, timpul se oprește și nu mai există decât eu și performanța. E o stare de flow în care totul pare posibil și mă simt cu adevărat viu.'
  },
  {
    id: 'dreams_2',
    categoryId: 'dreams',
    questionText: 'Cum îți imaginezi ziua în care vei spune „Am reușit!\"? Cine e lângă tine? Ce simți?',
    placeholder: 'Descrie momentul în care îți vei atinge marele obiectiv...',
    minChars: 100,
    maxChars: 500,
    exampleAnswer: 'Îmi imaginez că sunt pe podium la campionatul național, cu medalia de aur la gât. Lângă mine sunt părinții mei, antrenorul și toți cei care au crezut în mine. Simt o bucurie imensă și mândria că nu am renunțat niciodată.'
  },
  {
    id: 'dreams_3',
    categoryId: 'dreams',
    questionText: 'Dacă ai putea primi un sfat de la sportivul pe care îl admiri cel mai mult, ce ai vrea să știi?',
    placeholder: 'Ce întrebare i-ai pune idolului tău sportiv...',
    minChars: 100,
    maxChars: 500,
    exampleAnswer: 'Aș vrea să știu cum a reușit să rămână motivat în momentele în care părea că nu progresează. Cum și-a găsit forța să continue când toți îi spuneau că nu va reuși. Secretul lui pentru a transforma presiunea în performanță.'
  },

  // Category 4: Sprijin și fani - Legătura cu susținătorii
  {
    id: 'support_1',
    categoryId: 'support',
    questionText: 'Cum ar fi fost cariera ta dacă ai fi avut o comunitate de fani care te susțin la fiecare pas?',
    placeholder: 'Imaginează-ți cum ar fi fost cu sprijinul unei comunități...',
    minChars: 100,
    maxChars: 500,
    exampleAnswer: 'Cred că m-aș fi simțit mai încrezător și mai motivat. Să știu că sunt oameni care cred în mine și mă susțin ar fi fost ca un vânt puternic în spate. Fiecare antrenament ar fi avut mai mult sens, știind că fac asta nu doar pentru mine.'
  },
  {
    id: 'support_2',
    categoryId: 'support',
    questionText: 'Dacă ai putea să le arăți fanilor un moment unic din viața ta, care ar fi acela și de ce?',
    placeholder: 'Alege momentul pe care l-ai împărtăși cu susținătorii tăi...',
    minChars: 100,
    maxChars: 500,
    exampleAnswer: 'Le-aș arăta primul meu antrenament după accidentare. Voiam să renunț, dar am ales să încerc din nou. Acel moment când am simțit că pot să mă întorc la sport a fost cel mai puternic din viața mea. Voiam să vadă că nu contează câte ori cazi, ci că te ridici.'
  },
  {
    id: 'support_3',
    categoryId: 'support',
    questionText: 'Dacă fanii ar putea trăi o zi din viața ta de atlet, ce ai vrea să le arăți?',
    placeholder: 'Descrie o zi tipică pe care ai vrea să o împărtășești...',
    minChars: 100,
    maxChars: 500,
    exampleAnswer: 'Aș vrea să vadă ce înseamnă cu adevărat să fii atlet: trezirea la 6 dimineața, antrenamentele grele, oboseala, dar și bucuria pe care o simți când îți depășești limitele. Să înțeleagă că în spatele fiecărei performanțe stă muncă și dedicare.'
  },
  {
    id: 'support_4',
    categoryId: 'support',
    questionText: 'Cum ai vrea să îi implici pe susținătorii tăi în călătoria ta?',
    placeholder: 'Explică cum ar putea fanii să facă parte din drumul tău...',
    minChars: 100,
    maxChars: 500,
    exampleAnswer: 'Mi-ar plăcea să îi țin la curent cu progresul meu, să le povestesc despre provocările pe care le înfrunt și să le cer sfaturi. Să simt că sunt parte din echipa mea și că fiecare competiție este și a lor, nu doar a mea.'
  },

  // Category 5: Mesaj pentru generația următoare - Inspiră-i pe cei care vin din urmă
  {
    id: 'legacy_1',
    categoryId: 'legacy',
    questionText: 'Dacă un copil talentat, dar descurajat, ar citi acest interviu, ce i-ai spune ca să-l faci să creadă din nou în visul lui?',
    placeholder: 'Scrie un mesaj pentru copiii care se gândesc să renunțe...',
    minChars: 100,
    maxChars: 500,
    exampleAnswer: 'Dragă copil, știu că pare greu și că uneori ai vrea să renunți. Dar talentul tău este un cadou care nu trebuie irosit. Eu am fost ca tine, plin de îndoieli, dar am ales să continui. Fiecare pas mic pe care îl faci te aduce mai aproape de vis. Nu renunța!'
  },
  {
    id: 'legacy_2',
    categoryId: 'legacy',
    questionText: 'Care este cea mai frumoasă lecție pe care sportul ți-a oferit-o?',
    placeholder: 'Povestește-ne cea mai valoroasă lecție învățată din sport...',
    minChars: 100,
    maxChars: 500,
    exampleAnswer: 'Sportul m-a învățat că nu contează cât de des cazi, ci cât de rapid te ridici. M-a învățat să nu mă compar cu alții, ci să fiu cea mai bună versiune a mea. Și cel mai important, că visurile se împlinesc doar dacă muncești pentru ele.'
  },
  {
    id: 'legacy_3',
    categoryId: 'legacy',
    questionText: 'Ce le-ai spune celor care cred că nu au șanse din cauza obstacolelor?',
    placeholder: 'Mesajul tău pentru cei care se simt descurajați de greutăți...',
    minChars: 100,
    maxChars: 500,
    exampleAnswer: 'Obstacolele nu sunt acolo să te oprească, ci să te facă mai puternic. Fiecare campion pe care îl admiri a trecut prin momente grele. Diferența este că ei au ales să vadă obstacolele ca pe niște trepte, nu ca pe niște ziduri.'
  },
  {
    id: 'legacy_4',
    categoryId: 'legacy',
    questionText: 'Ce îți dorești cel mai mult să lași în urmă în sport, dincolo de propriile tale reușite?',
    placeholder: 'Descrie moștenirea pe care vrei să o lași în sport...',
    minChars: 100,
    maxChars: 500,
    exampleAnswer: 'Vreau să inspir o generație întreagă de copii să nu renunțe la visurile lor. Să demonstrez că originea nu contează, ci doar munca și perseverența. Să las o urmă care să îi motiveze pe cei care vin după mine să creadă în ei înșiși.'
  }
];

export const STORY_CATEGORIES: StoryCategory[] = [
  {
    id: 'beginnings',
    title: 'Despre începuturi',
    description: 'Cum a început totul?',
    icon: '🌟',
    questions: STORY_QUESTIONS.filter(q => q.categoryId === 'beginnings'),
    requiredQuestions: 2
  },
  {
    id: 'challenges',
    title: 'Sacrificii și obstacole',
    description: 'Momentele care te-au definit',
    icon: '💪',
    questions: STORY_QUESTIONS.filter(q => q.categoryId === 'challenges'),
    requiredQuestions: 2
  },
  {
    id: 'dreams',
    title: 'Visuri și motivație',
    description: 'De ce merită să lupți?',
    icon: '🎯',
    questions: STORY_QUESTIONS.filter(q => q.categoryId === 'dreams'),
    requiredQuestions: 2
  },
  {
    id: 'support',
    title: 'Sprijin și fani',
    description: 'Legătura cu susținătorii',
    icon: '🤝',
    questions: STORY_QUESTIONS.filter(q => q.categoryId === 'support'),
    requiredQuestions: 2
  },
  {
    id: 'legacy',
    title: 'Mesaj pentru generația următoare',
    description: 'Inspiră-i pe cei care vin din urmă',
    icon: '🌱',
    questions: STORY_QUESTIONS.filter(q => q.categoryId === 'legacy'),
    requiredQuestions: 1
  }
];

export const MINIMUM_QUESTIONS_FOR_COMPLETION = 9; // 50% of 18 questions
export const MINIMUM_ANSWER_LENGTH = 100;
export const MAXIMUM_ANSWER_LENGTH = 500;