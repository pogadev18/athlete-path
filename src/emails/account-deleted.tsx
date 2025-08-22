import { Body, Container, Head, Html, Img, Link, Preview, Section, Text } from '@react-email/components'
import { Tailwind } from '@react-email/tailwind'
import { env } from '@/env'

export const BASE_URL = env.HOST_NAME

interface AccountDeletedEmailProps {
  userName: string
  deletedAt: string
}

export const AccountDeletedEmail = ({ userName, deletedAt }: AccountDeletedEmailProps) => {
  const previewText = 'Contul tău AthletePath a fost șters'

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
              Îți confirmăm că contul tău AthletePath a fost șters definitiv la {deletedAt}, conform solicitării tale.
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              <strong>Important:</strong> Contul tău și toate datele asociate au fost șterse permanent și ireversibil. Nu
              există posibilitatea de recuperare a acestor informații.
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Dacă vrei să folosești din nou AthletePath în viitor, va trebui să creezi un cont nou la{' '}
              <Link href={`${BASE_URL}/sign-up`} className="text-primaryOrange underline">
                athletepath.pro/sign-up
              </Link>
              .
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">Ce s-a întâmplat cu datele tale:</Text>
            <Text className="text-black text-[14px] leading-[24px] ml-4">
              • Profilul tău a fost șters permanent
              <br />
              • Toate campaniile au fost închise definitiv
              <br />
              • Contul nu mai poate fi accesat
              <br />• Toate datele personale au fost eliminate din sistemele noastre
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Dacă nu ai solicitat tu ștergerea contului, te rugăm să ne contactezi IMEDIAT la{' '}
              <Link href="mailto:contact@athletepath.com" className="text-primaryOrange underline">
                contact@athletepath.com
              </Link>{' '}
              pentru a investiga și a preveni accesul neautorizat la alte conturi.
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Îți mulțumim că ai făcut parte din comunitatea AthletePath. Îți dorim mult succes în continuare!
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

AccountDeletedEmail.PreviewProps = {
  userName: 'Ion Popescu',
  deletedAt: '12 ianuarie 2025, 14:30'
} as AccountDeletedEmailProps

export default AccountDeletedEmail
