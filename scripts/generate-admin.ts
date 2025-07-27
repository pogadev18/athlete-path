#!/usr/bin/env tsx

/**
 * Script to generate hashed credentials for admin users
 * Usage: tsx scripts/generate-admin.ts <username> <password> <pin>
 * 
 * Example: tsx scripts/generate-admin.ts admin1 MySecurePassword123 1234
 */

import crypto from 'crypto'

const ITERATIONS = 10000

async function hashPassword(plainTextPassword: string, salt: string) {
  return new Promise<string>((resolve, reject) => {
    crypto.pbkdf2(plainTextPassword, salt, ITERATIONS, 64, 'sha512', (err, derivedKey) => {
      if (err) reject(err)
      resolve(derivedKey.toString('hex'))
    })
  })
}

async function hashPin(pin: string, salt: string) {
  return new Promise<string>((resolve, reject) => {
    crypto.pbkdf2(pin, salt, ITERATIONS, 32, 'sha512', (err, derivedKey) => {
      if (err) reject(err)
      resolve(derivedKey.toString('hex'))
    })
  })
}

async function main() {
  const args = process.argv.slice(2)
  
  if (args.length !== 3) {
    console.error('Usage: tsx scripts/generate-admin.ts <username> <password> <pin>')
    console.error('Example: tsx scripts/generate-admin.ts admin1 MySecurePassword123 1234')
    process.exit(1)
  }
  
  const [username, password, pin] = args
  
  if (!/^\d{4}$/.test(pin)) {
    console.error('Error: PIN must be exactly 4 digits')
    process.exit(1)
  }
  
  const passwordSalt = crypto.randomBytes(128).toString('base64')
  const pinSalt = crypto.randomBytes(64).toString('base64')
  
  const passwordHash = await hashPassword(password, passwordSalt)
  const pinHash = await hashPin(pin, pinSalt)
  
  console.log('\n=== Admin Credentials Generated ===\n')
  console.log(`Username: ${username}`)
  console.log(`Password: [hidden]`)
  console.log(`PIN: [hidden]`)
  
  console.log('\n=== SQL Command ===\n')
  console.log(`INSERT INTO ap_candy_rockets (username, password_hash, salt, pin_hash, pin_salt) 
VALUES ('${username}', '${passwordHash}', '${passwordSalt}', '${pinHash}', '${pinSalt}');`)
  
  console.log('\n=== Instructions ===\n')
  console.log('1. Run the SQL command above in your database')
  console.log('2. Access the admin area at: /dashboard/[ADMIN_SECRET_PATH]/')
  console.log('3. Login with the username, password, and PIN you provided')
  console.log('\nIMPORTANT: Keep your credentials safe and never commit them to version control!')
}

main().catch(console.error)