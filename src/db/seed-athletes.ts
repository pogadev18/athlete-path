import 'dotenv/config'

import { database, pg } from './index'
import { accounts, users, athleteAchievements, athleteMedia, campaigns } from '@/db/schema'
import { sql } from 'drizzle-orm'

// Romanian cities for realistic data
const cities = [
  'București', 'Cluj-Napoca', 'Timișoara', 'Iași', 'Constanța',
  'Craiova', 'Brașov', 'Galați', 'Ploiești', 'Oradea'
]

// Sports in Romanian
const sports = [
  'Tenis', 'Fotbal', 'Baschet', 'Înot', 'Atletism',
  'Gimnastică', 'Handbal', 'Volei', 'Box', 'Judo'
]

// Romanian first and last names
const firstNames = [
  'Ion', 'Maria', 'Gheorghe', 'Ana', 'Nicolae', 'Elena', 'Vasile', 'Ioana',
  'Marian', 'Mihaela', 'Constantin', 'Andreea', 'Adrian', 'Alexandra', 'Cristian',
  'Diana', 'Gabriel', 'Raluca', 'Daniel', 'Simona', 'Florin', 'Cristina',
  'Bogdan', 'Monica', 'Sorin', 'Laura', 'Radu', 'Carmen', 'Stefan', 'Oana'
]

const lastNames = [
  'Popescu', 'Ionescu', 'Popa', 'Radu', 'Stoica', 'Stan', 'Dumitrescu',
  'Gheorghe', 'Constantin', 'Marin', 'Tudor', 'Florescu', 'Dima', 'Nistor',
  'Cristea', 'Preda', 'Moldovan', 'Petrescu', 'Niculescu', 'Manole'
]

// Competition names for achievements
const competitions = [
  'Campionatul Național', 'Cupa României', 'Campionatul European',
  'Campionatul Mondial', 'Olimpiada Națională', 'Cupa Brașov',
  'Turneul Internacional București', 'Memorialul Constantin Brâncuși',
  'Cupa Federației', 'Campionatul Balcanic'
]

// Generate random date between min and max age
function generateBirthDate(minAge: number, maxAge: number): Date {
  const today = new Date()
  const maxDate = new Date(today.getFullYear() - minAge, today.getMonth(), today.getDate())
  const minDate = new Date(today.getFullYear() - maxAge, today.getMonth(), today.getDate())
  const randomTime = minDate.getTime() + Math.random() * (maxDate.getTime() - minDate.getTime())
  return new Date(randomTime)
}

// Generate random email
function generateEmail(firstName: string, lastName: string, index: number): string {
  const normalized = `${firstName.toLowerCase().replace(/ă/g, 'a').replace(/â/g, 'a').replace(/î/g, 'i').replace(/ș/g, 's').replace(/ț/g, 't')}.${lastName.toLowerCase().replace(/ă/g, 'a').replace(/â/g, 'a').replace(/î/g, 'i').replace(/ș/g, 's').replace(/ț/g, 't')}${index}`
  return `${normalized}@test.com`
}

// Generate random phone number
function generatePhone(): string {
  const prefixes = ['070', '072', '073', '074', '075', '076', '077', '078', '079']
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)]
  const number = Math.floor(Math.random() * 9000000) + 1000000
  return `${prefix}${number}`
}

// Random parent email for minors
function generateParentEmail(firstName: string, lastName: string, index: number): string {
  const normalized = `parent.${firstName.toLowerCase().replace(/ă/g, 'a').replace(/â/g, 'a').replace(/î/g, 'i').replace(/ș/g, 's').replace(/ț/g, 't')}.${lastName.toLowerCase().replace(/ă/g, 'a').replace(/â/g, 'a').replace(/î/g, 'i').replace(/ș/g, 's').replace(/ț/g, 't')}${index}`
  return `${normalized}@test.com`
}

// Generate achievements for an athlete
function generateAchievements(sport: string): Array<{
  competitionName: string
  year: number
  category: string
  place: number
  additionalInfo: string
}> {
  const numAchievements = Math.floor(Math.random() * 4) + 2 // 2-5 achievements
  const achievements = []
  const currentYear = new Date().getFullYear()
  
  for (let i = 0; i < numAchievements; i++) {
    const year = currentYear - Math.floor(Math.random() * 5) // Last 5 years
    const competition = competitions[Math.floor(Math.random() * competitions.length)]
    const place = Math.floor(Math.random() * 10) + 1 // 1st to 10th place
    const categories = ['Juniori', 'Seniori', 'U18', 'U16', 'U14']
    const category = categories[Math.floor(Math.random() * categories.length)]
    
    achievements.push({
      competitionName: `${competition} - ${sport}`,
      year,
      category,
      place,
      additionalInfo: place <= 3 ? 'Medalie' : 'Participare'
    })
  }
  
  return achievements
}

async function main() {
  console.log('🌱 Starting athlete seeding...')

  // Delete existing test data
  console.log('🧹 Cleaning existing test data...')
  await database.delete(campaigns).where(sql`1=1`)
  await database.delete(athleteMedia).where(sql`1=1`)
  await database.delete(athleteAchievements).where(sql`1=1`)
  await database.delete(accounts).where(sql`1=1`)
  await database.delete(users).where(sql`1=1`)

  const athletes: Array<{
    email: string
    emailVerified: Date
    role: 'athlete'
    fullName: string
    firstName: string
    lastName: string
    dateOfBirth: Date
    phone: string
    sport: string
    city: string
    country: string
    clubAffiliation: string | null
    profileStatus: 'approved'
    termsAccepted: boolean
    termsAcceptedAt: Date
    termsVersion: string
    communityAccepted: boolean
    communityAcceptedAt: Date
    consentAccepted: boolean
    consentAcceptedAt: Date | null
    consentSignedBy: string | null
    parentEmail: string | null
    parentPhone: string | null
    parentFirstName: string | null
    parentLastName: string | null
    instagramHandle: string | null
    hasActiveCampaign: boolean
  }> = []
  
  // Generate 60 diverse athletes
  for (let i = 1; i <= 60; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)]
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)]
    const fullName = `${firstName} ${lastName}`
    const email = generateEmail(firstName, lastName, i)
    const dateOfBirth = generateBirthDate(14, 30) // Ages 14-30
    const sport = sports[Math.floor(Math.random() * sports.length)]
    const city = cities[Math.floor(Math.random() * cities.length)]
    const phone = generatePhone()
    
    // Calculate if minor (under 18)
    const today = new Date()
    const age = today.getFullYear() - dateOfBirth.getFullYear()
    const isMinor = age < 18
    
    // 70% chance of having an active campaign
    const hasActiveCampaign = Math.random() < 0.7
    
    const athlete = {
      email,
      emailVerified: new Date(), // All athletes have verified emails
      role: 'athlete' as const,
      fullName,
      firstName,
      lastName,
      dateOfBirth,
      phone,
      sport,
      city,
      country: 'Romania',
      clubAffiliation: Math.random() < 0.6 ? `CS ${city}` : null,
      profileStatus: 'approved' as const,
      termsAccepted: true,
      termsAcceptedAt: new Date(),
      termsVersion: '1.0',
      communityAccepted: true,
      communityAcceptedAt: new Date(),
      consentAccepted: isMinor,
      consentAcceptedAt: isMinor ? new Date() : null,
      consentSignedBy: isMinor ? 'parent' : null,
      parentEmail: isMinor ? generateParentEmail(firstName, lastName, i) : null,
      parentPhone: isMinor ? generatePhone() : null,
      parentFirstName: isMinor ? firstNames[Math.floor(Math.random() * firstNames.length)] : null,
      parentLastName: isMinor ? lastNames[Math.floor(Math.random() * lastNames.length)] : null,
      instagramHandle: Math.random() < 0.4 ? `@${firstName.toLowerCase()}${lastName.toLowerCase()}${sport.toLowerCase()}` : null,
      hasActiveCampaign
    }
    
    athletes.push(athlete)
  }

  console.log(`👥 Creating ${athletes.length} test athletes...`)

  // Insert athletes in batches
  const batchSize = 10
  const insertedAthletes = []
  
  for (let i = 0; i < athletes.length; i += batchSize) {
    const batch = athletes.slice(i, i + batchSize)
    const insertedBatch = await database
      .insert(users)
      .values(batch)
      .returning()
    
    insertedAthletes.push(...insertedBatch)
    console.log(`   ✅ Inserted batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(athletes.length / batchSize)}`)
  }

  // Create accounts for all athletes
  console.log('🔐 Creating accounts for athletes...')
  const accountsData = insertedAthletes.map(athlete => ({
    userId: athlete.id,
    accountType: 'email' as const,
    password: '39a491e82a8c8b7d85294ce9dde7d91c62895c87e78b289dabb2e55ae5e317ee9285738a2ff5deac5de0c8182592674b28f96882527cb6d90f988fef2b96d9c2', // 'password'
    salt: 'bAxwTKjE6LjYiH/tyYPin7bTGd+Gp2AlaWSJ10W6VDnDXuBeQLQYMHkxRPzuYQ7zfN9EjRE0aFxe5ECoI0TpWAeRWeoxaa/MDfc73dQ+dJA3o5t7lkzpoa8QVdT9DGkY95a24k4z1rGsROywa0VY1splQzPDPa1I7Lo7Sc6P6MU=',
    googleId: null
  }))

  await database.insert(accounts).values(accountsData)

  // Generate achievements for each athlete
  console.log('🏆 Creating achievements...')
  const allAchievements = []
  
  for (const athlete of insertedAthletes) {
    const achievements = generateAchievements(athlete.sport!)
    for (const achievement of achievements) {
      allAchievements.push({
        userId: athlete.id,
        ...achievement
      })
    }
  }

  await database.insert(athleteAchievements).values(allAchievements)

  // Create some active campaigns for athletes with hasActiveCampaign = true
  console.log('🎯 Creating active campaigns...')
  const athletesWithCampaigns = insertedAthletes.filter((_, index) => athletes[index].hasActiveCampaign)
  const campaignsData = athletesWithCampaigns.map(athlete => {
    const campaignId = `${athlete.fullName!.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}-c-${athlete.id}`
    const targetAmount = (Math.floor(Math.random() * 8) + 3) * 100000 // 300€ to 1000€ in cents
    const startDate = new Date()
    const endDate = new Date(startDate.getTime() + (30 + Math.floor(Math.random() * 60)) * 24 * 60 * 60 * 1000) // 30-90 days

    return {
      campaignId,
      userId: athlete.id,
      title: `Susține-l pe ${athlete.fullName} în ${athlete.sport}`,
      objective: `Vreau să particip la competițiile naționale de ${athlete.sport} și am nevoie de susținerea voastră pentru echipamente și antrenamente.`,
      targetAmountCents: targetAmount,
      startDate,
      endDate,
      status: 'active' as const,
      isRunning: true,
      approvedAt: new Date(),
      approvedBy: null
    }
  })

  if (campaignsData.length > 0) {
    await database.insert(campaigns).values(campaignsData)
  }

  await pg.end()

  // Print summary
  console.log('\n📊 Seeding Summary:')
  console.log(`✅ Created ${insertedAthletes.length} athletes`)
  console.log(`✅ Created ${allAchievements.length} achievements`)
  console.log(`✅ Created ${campaignsData.length} active campaigns`)
  
  // Print distribution stats
  const cityStats = cities.map(city => ({
    city,
    count: athletes.filter(a => a.city === city).length
  }))
  
  const sportStats = sports.map(sport => ({
    sport,
    count: athletes.filter(a => a.sport === sport).length
  }))

  const ageStats = {
    '14-16': athletes.filter(a => {
      const age = new Date().getFullYear() - a.dateOfBirth.getFullYear()
      return age >= 14 && age <= 16
    }).length,
    '17-20': athletes.filter(a => {
      const age = new Date().getFullYear() - a.dateOfBirth.getFullYear()
      return age >= 17 && age <= 20
    }).length,
    '21-25': athletes.filter(a => {
      const age = new Date().getFullYear() - a.dateOfBirth.getFullYear()
      return age >= 21 && age <= 25
    }).length,
    '26-30': athletes.filter(a => {
      const age = new Date().getFullYear() - a.dateOfBirth.getFullYear()
      return age >= 26 && age <= 30
    }).length
  }

  console.log('\n🌍 Distribution by City:')
  cityStats.forEach(stat => stat.count > 0 && console.log(`   ${stat.city}: ${stat.count} atleți`))
  
  console.log('\n🏃 Distribution by Sport:')
  sportStats.forEach(stat => stat.count > 0 && console.log(`   ${stat.sport}: ${stat.count} atleți`))
  
  console.log('\n📅 Distribution by Age:')
  Object.entries(ageStats).forEach(([range, count]) => count > 0 && console.log(`   ${range} ani: ${count} atleți`))
  
  console.log('\n🌟 Filter Testing Scenarios:')
  console.log('1. Age 14-18:', athletes.filter(a => {
    const age = new Date().getFullYear() - a.dateOfBirth.getFullYear()
    return age >= 14 && age <= 18
  }).length, 'athletes')
  console.log('2. București:', athletes.filter(a => a.city === 'București').length, 'athletes')
  console.log('3. Tenis:', athletes.filter(a => a.sport === 'Tenis').length, 'athletes')
  console.log('4. With active campaigns:', athletes.filter(a => a.hasActiveCampaign).length, 'athletes')
  console.log('5. Minors (under 18):', athletes.filter(a => {
    const age = new Date().getFullYear() - a.dateOfBirth.getFullYear()
    return age < 18
  }).length, 'athletes')

  console.log('\n🎉 Athlete seeding completed successfully!')
  console.log('Run "npm run db:studio" to view the data')
}

main().catch((error) => {
  console.error('❌ Error during seeding:', error)
  process.exit(1)
})