export interface SupporterBadge {
  type: 'top-supporter' | 'recurring-donor' | 'frequent-messenger'
  label: string
  color: string
}

export interface Supporter {
  id: string
  name: string
  email: string
  avatarInitials: string
  badges: SupporterBadge[]
  totalDonated: number
  donationCount: number
  messageCount: number
  joinedDate: Date
}

export interface Message {
  id: string
  supporterId: string
  content: string
  timestamp: Date
  status: 'new' | 'read' | 'replied'
  campaignName?: string
  donationAmount?: number
}

export interface QuickResponse {
  id: string
  title: string
  template: string
}

export const mockSupporters: Supporter[] = [
  {
    id: '1',
    name: 'Maria Ionescu',
    email: 'maria.ionescu@email.com',
    avatarInitials: 'MI',
    badges: [
      { type: 'top-supporter', label: 'Top susținător', color: 'bg-yellow-500' },
      { type: 'recurring-donor', label: 'Donator recurent', color: 'bg-blue-500' }
    ],
    totalDonated: 1250,
    donationCount: 8,
    messageCount: 12,
    joinedDate: new Date('2024-01-15')
  },
  {
    id: '2',
    name: 'Andrei Popescu',
    email: 'andrei.pop@email.com',
    avatarInitials: 'AP',
    badges: [
      { type: 'frequent-messenger', label: 'Mesaje frecvente', color: 'bg-green-500' }
    ],
    totalDonated: 300,
    donationCount: 3,
    messageCount: 15,
    joinedDate: new Date('2024-02-20')
  },
  {
    id: '3',
    name: 'Elena Cristea',
    email: 'elena.cristea@email.com',
    avatarInitials: 'EC',
    badges: [
      { type: 'recurring-donor', label: 'Donator recurent', color: 'bg-blue-500' }
    ],
    totalDonated: 800,
    donationCount: 6,
    messageCount: 4,
    joinedDate: new Date('2024-03-10')
  },
  {
    id: '4',
    name: 'Mihai Georgescu',
    email: 'mihai.g@email.com',
    avatarInitials: 'MG',
    badges: [],
    totalDonated: 150,
    donationCount: 1,
    messageCount: 2,
    joinedDate: new Date('2024-07-05')
  },
  {
    id: '5',
    name: 'Ana Dumitrescu',
    email: 'ana.dumitrescu@email.com',
    avatarInitials: 'AD',
    badges: [
      { type: 'top-supporter', label: 'Top susținător', color: 'bg-yellow-500' }
    ],
    totalDonated: 2100,
    donationCount: 12,
    messageCount: 8,
    joinedDate: new Date('2023-12-01')
  }
]

export const mockMessages: Message[] = [
  {
    id: '1',
    supporterId: '1',
    content: 'Felicitări pentru performanța de la ultimele competiții! Este incredibil să văd cât de mult ai progresat. Îți doresc mult succes în continuare și sper să te pot susține și la următoarele evenimente.',
    timestamp: new Date('2024-08-20T14:30:00'),
    status: 'new',
    campaignName: 'Echipament pentru Campionatul European',
    donationAmount: 200
  },
  {
    id: '2',
    supporterId: '2',
    content: 'Salut! Am văzut postarea ta de pe Instagram cu antrenamentele de dimineață. Mă inspiră dedicarea ta! Îți urez mult noroc la următoarea competiție și îți promit că voi fi acolo să te susțin.',
    timestamp: new Date('2024-08-21T09:15:00'),
    status: 'new',
    campaignName: 'Training Camp în Austria'
  },
  {
    id: '3',
    supporterId: '3',
    content: 'Mulțumesc pentru actualizarea despre progresul tău! Este minunat să văd că investiția în echipamentul nou și-a dovedit eficiența. Continui să fiu alături de tine în această călătorie!',
    timestamp: new Date('2024-08-19T16:45:00'),
    status: 'new',
    donationAmount: 150
  },
  {
    id: '4',
    supporterId: '4',
    content: 'Îți mulțumesc că mi-ai răspuns la mesajul anterior! Apreciez timpul pe care îl dedici pentru a interacționa cu susținătorii tăi. Această atitudine te face și mai specială ca atlet.',
    timestamp: new Date('2024-08-18T11:20:00'),
    status: 'read'
  },
  {
    id: '5',
    supporterId: '5',
    content: 'Îmi pare rău că am ratat livestream-ul de ieri, dar am văzut înregistrarea. Explicațiile tale despre tehnica de antrenament au fost foarte utile și pentru mine ca alergător amator. Mulțumesc!',
    timestamp: new Date('2024-08-17T20:10:00'),
    status: 'read'
  },
  {
    id: '6',
    supporterId: '1',
    content: 'Tocmai am văzut rezultatele de la competiția de weekend! Locul 2 este fantastic! Sunt mândră că te susțin și abia aștept să văd ce urmează în sezonul acesta.',
    timestamp: new Date('2024-08-16T13:30:00'),
    status: 'replied',
    campaignName: 'Echipament pentru Campionatul European'
  },
  {
    id: '7',
    supporterId: '2',
    content: 'Am urmărit interviul tău de la televiziune săptămâna trecută. M-ai impresionat cu maturitatea și profesionalismul tău. România are nevoie de mai mulți sportivi ca tine!',
    timestamp: new Date('2024-08-15T18:00:00'),
    status: 'replied'
  },
  {
    id: '8',
    supporterId: '3',
    content: 'Îți transmit gânduri bune înainte de competiția de mâine. Știu că vei da tot ce ai mai bun! Indiferent de rezultat, sunt mândră de tot ce ai realizat până acum.',
    timestamp: new Date('2024-08-14T19:45:00'),
    status: 'replied',
    donationAmount: 100
  }
]

export const quickResponseTemplates: QuickResponse[] = [
  {
    id: '1',
    title: 'Mulțumire generală',
    template: 'Îți mulțumesc din suflet pentru susținere și pentru mesajul frumos! Înseamnă mult pentru mine să știu că ai încredere în mine și în parcursul meu sportiv. 🙏'
  },
  {
    id: '2',
    title: 'Mulțumire pentru donație',
    template: 'Sunt profund recunoscătoare pentru generozitatea ta! Donația ta mă ajută să îmi continui pregătirea și să urmăresc visurile mele sportive. Nu pot să îți mulțumesc destul! ❤️'
  },
  {
    id: '3',
    title: 'Actualizare despre antrenament',
    template: 'Mă bucur să îți împart că antrenamentele merg foarte bine! Zilele acestea mă concentrez pe [specifică focus-ul antrenamentului] și simt că fac progrese constante. Îți promit că voi da tot ce am mai bun! 💪'
  },
  {
    id: '4',
    title: 'Înainte de competiție',
    template: 'Îți mulțumesc pentru încurajări! Sunt nerăbdătoare să concurez și să dau tot ce am mai bun. Susținerea ta îmi dă putere și motivație extra. Te voi ține la curent cu rezultatele! 🏆'
  },
  {
    id: '5',
    title: 'După competiție',
    template: 'Mulțumesc că ai fost alături de mine! [Specifică rezultatul] nu ar fi fost posibil fără susținerea oamenilor ca tine. Îmi doresc să continui să te fac mândru/mândră! 🌟'
  },
  {
    id: '6',
    title: 'Invitație la evenimente',
    template: 'Dacă ai ocazia, te invit să vii să mă susții la [numele evenimentului] pe [data]. Ar însemna mult pentru mine să te văd în tribună! Dacă nu poți ajunge, înțeleg perfect. 🎯'
  }
]

export const getSupporterById = (supporterId: string): Supporter | undefined => {
  return mockSupporters.find(supporter => supporter.id === supporterId)
}

export const getMessagesByStatus = (status: Message['status']): Message[] => {
  return mockMessages.filter(message => message.status === status)
}

export const getUnreadMessagesCount = (): number => {
  return mockMessages.filter(message => message.status === 'new').length
}