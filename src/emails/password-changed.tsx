import * as React from 'react'
import { Body, Container, Head, Heading, Html, Link, Preview, Text } from '@react-email/components'

interface PasswordChangedEmailProps {
  userName: string
  changedAt: string
}

export const PasswordChangedEmail = ({ userName, changedAt }: PasswordChangedEmailProps) => (
  <Html>
    <Head />
    <Preview>Parola ta AthletePath a fost schimbată</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>Parola schimbată cu succes</Heading>
        
        <Text style={text}>
          Salut {userName},
        </Text>
        
        <Text style={text}>
          Îți confirmăm că parola contului tău AthletePath a fost schimbată cu succes la {changedAt}.
        </Text>
        
        <Text style={text}>
          Dacă nu ai făcut tu această modificare, te rugăm să ne contactezi imediat la{' '}
          <Link href="mailto:contact@athletepath.pro" style={link}>
            contact@athletepath.pro
          </Link>
          .
        </Text>
        
        <Text style={text}>
          Pentru securitatea contului tău, te-am deconectat de pe toate dispozitivele. 
          Va trebui să te conectezi din nou folosind noua parolă.
        </Text>
        
        <Text style={text}>
          Sfaturi pentru securitatea contului:
        </Text>
        
        <ul style={list}>
          <li>Folosește o parolă unică pentru fiecare cont</li>
          <li>Nu împărtăși parola cu nimeni</li>
          <li>Activează autentificarea în doi pași când devine disponibilă</li>
        </ul>
        
        <Text style={footer}>
          Cu drag,
          <br />
          Echipa AthletePath
        </Text>
      </Container>
    </Body>
  </Html>
)

PasswordChangedEmail.PreviewProps = {
  userName: 'Ion Popescu',
  changedAt: '12 ianuarie 2025, 14:30'
} as PasswordChangedEmailProps

export default PasswordChangedEmail

const main = {
  backgroundColor: '#f6f9fc',
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif'
}

const container = {
  backgroundColor: '#ffffff',
  margin: '0 auto',
  padding: '20px 0 48px',
  marginBottom: '64px'
}

const h1 = {
  color: '#333',
  fontSize: '24px',
  fontWeight: '600',
  lineHeight: '40px',
  margin: '0 0 20px',
  padding: '0 48px'
}

const text = {
  color: '#333',
  fontSize: '16px',
  lineHeight: '26px',
  margin: '0 0 10px 0',
  padding: '0 48px'
}

const link = {
  color: '#f97316',
  textDecoration: 'underline'
}

const list = {
  color: '#333',
  fontSize: '16px',
  lineHeight: '26px',
  margin: '0 0 10px 0',
  padding: '0 48px 0 68px'
}

const footer = {
  color: '#898989',
  fontSize: '14px',
  lineHeight: '22px',
  margin: '40px 0 0',
  padding: '0 48px'
}