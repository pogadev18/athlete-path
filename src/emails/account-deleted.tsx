import * as React from 'react'
import { Body, Container, Head, Heading, Html, Link, Preview, Text } from '@react-email/components'

interface AccountDeletedEmailProps {
  userName: string
  deletedAt: string
}

export const AccountDeletedEmail = ({ userName, deletedAt }: AccountDeletedEmailProps) => (
  <Html>
    <Head />
    <Preview>Contul tău AthletePath a fost șters</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>Contul tău a fost șters</Heading>
        
        <Text style={text}>
          Salut {userName},
        </Text>
        
        <Text style={text}>
          Îți confirmăm că contul tău AthletePath a fost șters definitiv la {deletedAt}, conform solicitării tale.
        </Text>
        
        <Text style={text}>
          <strong>Important:</strong> Contul tău și toate datele asociate au fost șterse permanent și ireversibil.
          Nu există posibilitatea de recuperare a acestor informații.
        </Text>
        
        <Text style={text}>
          Dacă vrei să folosești din nou AthletePath în viitor, va trebui să creezi un cont nou la{' '}
          <Link href="https://athletepath.pro/sign-up" style={link}>
            athletepath.pro/sign-up
          </Link>.
        </Text>
        
        <Text style={text}>
          Ce s-a întâmplat cu datele tale:
        </Text>
        
        <ul style={list}>
          <li>Profilul tău a fost șters permanent</li>
          <li>Toate campaniile au fost închise definitiv</li>
          <li>Contul nu mai poate fi accesat</li>
          <li>Toate datele personale au fost eliminate din sistemele noastre</li>
        </ul>
        
        <Text style={text}>
          Dacă nu ai solicitat tu ștergerea contului, te rugăm să ne contactezi IMEDIAT la{' '}
          <Link href="mailto:contact@athletepath.pro" style={link}>
            contact@athletepath.pro
          </Link>{' '}
          pentru a investiga și a preveni accesul neautorizat la alte conturi.
        </Text>
        
        <Text style={text}>
          Îți mulțumim că ai făcut parte din comunitatea AthletePath. Îți dorim mult succes în continuare!
        </Text>
        
        <Text style={footer}>
          Cu drag,
          <br />
          Echipa AthletePath
        </Text>
      </Container>
    </Body>
  </Html>
)

AccountDeletedEmail.PreviewProps = {
  userName: 'Ion Popescu',
  deletedAt: '12 ianuarie 2025, 14:30'
} as AccountDeletedEmailProps

export default AccountDeletedEmail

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