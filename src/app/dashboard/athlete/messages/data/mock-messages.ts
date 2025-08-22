export interface SupporterBadge {
  type: 'top-donor' | 'recurring' | 'frequent'
  label: string
  icon: string
  color: string
}

export interface MockMessage {
  id: string
  senderName: string
  senderAvatar?: string
  message: string
  timestamp: Date
  isRead: boolean
  hasReplied: boolean
  supporterBadges: SupporterBadge[]
  donationAmount?: number
}

export const supporterBadges: Record<SupporterBadge['type'], SupporterBadge> = {
  'top-donor': {
    type: 'top-donor',
    label: 'Top Donator',
    icon: 'crown',
    color: 'text-yellow-600 bg-yellow-50 border-yellow-200'
  },
  'recurring': {
    type: 'recurring',
    label: 'Susținător Recurent',
    icon: 'refresh-cw',
    color: 'text-blue-600 bg-blue-50 border-blue-200'
  },
  'frequent': {
    type: 'frequent',
    label: 'Comunicator Activ',
    icon: 'message-circle',
    color: 'text-green-600 bg-green-50 border-green-200'
  }
}

export const mockMessages: MockMessage[] = [
  {
    id: '1',
    senderName: 'Maria Popescu',
    message: 'Bună! Îți doresc mult succes la următoarele competiții. Ai inspirat-o pe fiica mea să înceapă gimnastica. Mulțumesc pentru tot ce faci pentru sportul românesc!',
    timestamp: new Date('2024-08-20T10:30:00'),
    isRead: false,
    hasReplied: false,
    supporterBadges: [supporterBadges['top-donor'], supporterBadges['frequent']],
    donationAmount: 500
  },
  {
    id: '2',
    senderName: 'Andrei Munteanu',
    message: 'Felicitări pentru medalia de la campionatul național! Continuă să ne faci mândri. Te susțin lunar și voi continua să o fac.',
    timestamp: new Date('2024-08-19T14:15:00'),
    isRead: false,
    hasReplied: false,
    supporterBadges: [supporterBadges['recurring']],
    donationAmount: 100
  },
  {
    id: '3',
    senderName: 'Elena Constantinescu',
    message: 'Îți mulțumesc pentru videoclipul cu antrenamentul de ieri. Am văzut cât de mult te străduiești și mă motivează să te susțin în continuare. Mult noroc!',
    timestamp: new Date('2024-08-18T16:45:00'),
    isRead: true,
    hasReplied: true,
    supporterBadges: [supporterBadges['frequent']],
    donationAmount: 75
  },
  {
    id: '4',
    senderName: 'Mihai Stoica',
    message: 'Salut! Am urmărit cariera ta de câțiva ani și sunt impresionat de progresul făcut. Îți doresc să ajungi la Jocurile Olimpice! 🏆',
    timestamp: new Date('2024-08-17T09:20:00'),
    isRead: true,
    hasReplied: false,
    supporterBadges: [],
    donationAmount: 200
  },
  {
    id: '5',
    senderName: 'Ioana Petrescu',
    message: 'Bună ziua! Sunt antrenoare de gimnastică și apreciez foarte mult dedicația ta. Ar fi posibil să organizezi o întâlnire cu juniorii din clubul nostru?',
    timestamp: new Date('2024-08-16T11:30:00'),
    isRead: false,
    hasReplied: false,
    supporterBadges: [supporterBadges['recurring'], supporterBadges['frequent']],
    donationAmount: 150
  },
  {
    id: '6',
    senderName: 'Gabriel Ionescu',
    message: 'Te urmăresc pe rețelele sociale și îmi place foarte mult atitudinea ta pozitivă. Continuă așa și mult succes la următoarele competiții!',
    timestamp: new Date('2024-08-15T13:10:00'),
    isRead: true,
    hasReplied: true,
    supporterBadges: [supporterBadges['top-donor']],
    donationAmount: 300
  },
  {
    id: '7',
    senderName: 'Ana Georgescu',
    message: 'Mulțumesc că răspunzi la mesaje! Nu mulți sportivi fac asta. Îți apreciez timpul și energia pe care le dedici comunității.',
    timestamp: new Date('2024-08-14T08:45:00'),
    isRead: true,
    hasReplied: true,
    supporterBadges: [supporterBadges['frequent']],
    donationAmount: 50
  },
  {
    id: '8',
    senderName: 'Cristian Vasilescu',
    message: 'Am văzut interviul tău de la televizor. M-a impresionat maturitatea cu care vorbești. România are nevoie de sportivi ca tine!',
    timestamp: new Date('2024-08-13T19:30:00'),
    isRead: true,
    hasReplied: false,
    supporterBadges: [],
    donationAmount: 120
  }
]

export const quickResponseTemplates = [
  'Mulțumesc din suflet pentru susținerea ta! Înseamnă foarte mult pentru mine și mă motivează să continui.',
  'Îți apreciez sprijinul! Împreună vom atinge obiectivele și vom face România mândră.',
  'Mulțumesc pentru mesajul frumos! Fiecare cuvânt de încurajare contează enorm.',
  'Sunt recunoscător pentru susținerea ta constantă. Cu ajutorul tău, visurile devin realitate.',
  'Îți mulțumesc că îmi urmărești parcursul! Sper să ne vedem la competiții.',
  'Apreciez timpul pe care l-ai dedicat să îmi scrii. Răspunsul tău mă motivează să dau tot ce am mai bun.'
]