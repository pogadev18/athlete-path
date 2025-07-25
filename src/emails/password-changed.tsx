import { Body, Container, Head, Html, Img, Link, Preview, Section, Text } from '@react-email/components'
import { Tailwind } from '@react-email/tailwind'
import { env } from '@/env'

export const BASE_URL = env.HOST_NAME

interface PasswordChangedEmailProps {
  userName: string
  changedAt: string
}

export const PasswordChangedEmail = ({ userName, changedAt }: PasswordChangedEmailProps) => {
  const previewText = 'Parola ta AthletePath a fost schimbată'

  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Tailwind>
        <Body className="bg-white my-auto mx-auto font-sans px-2">
          <Container className="border border-solid border-[#eaeaea] rounded my-[40px] mx-auto p-[20px] max-w-[465px]">
            <Section className="mt-[32px]">
              <Img
                src={`${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/misc/logo_AP.png`}
                width="210"
                height="30"
                alt="Athlete Path Logo"
                className="my-0 mx-auto"
              />
            </Section>
            <Text className="text-black text-[14px] leading-[24px]">Salut {userName},</Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Îți confirmăm că parola contului tău AthletePath a fost schimbată cu succes la {changedAt}.
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Dacă nu ai făcut tu această modificare, te rugăm să ne contactezi imediat la{' '}
              <Link href="mailto:contact@athletepath.com" className="text-primaryOrange underline">
                contact@athletepath.com
              </Link>
              .
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Pentru securitatea contului tău, te-am deconectat de pe toate dispozitivele. Va trebui să te conectezi din nou
              folosind noua parolă.
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">Sfaturi pentru securitatea contului:</Text>
            <Text className="text-black text-[14px] leading-[24px] ml-4">
              • Folosește o parolă unică pentru fiecare cont
              <br />
              • Nu împărtăși parola cu nimeni
              <br />• Activează autentificarea în doi pași când devine disponibilă
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Cu drag,
              <br />
              Echipa AthletePath
            </Text>
            <Text className="text-gray-500 text-[12px] leading-[20px] mt-[32px]">
              Dacă ai întrebări sau ai nevoie de ajutor, nu ezita să ne contactezi la{' '}
              <Link href="mailto:contact@athletepath.com" className="text-primaryOrange underline">
                contact@athletepath.com
              </Link>
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}

PasswordChangedEmail.PreviewProps = {
  userName: 'Ion Popescu',
  changedAt: '12 ianuarie 2025, 14:30'
} as PasswordChangedEmailProps

export default PasswordChangedEmail
