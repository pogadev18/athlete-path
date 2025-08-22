import { Body, Container, Head, Html, Img, Link, Preview, Section, Text } from '@react-email/components'
import { Tailwind } from '@react-email/tailwind'
import { env } from '@/env'

export const BASE_URL = env.HOST_NAME

export function ProfileRejected({
  athleteName,
  reason,
  isPendingChanges = false
}: {
  athleteName: string
  reason: string
  isPendingChanges?: boolean
}) {
  return (
    <Html>
      <Head />
      <Preview>{isPendingChanges ? 'Modificările tale necesită ajustări' : 'Profilul tău necesită ajustări'}</Preview>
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

            <Text className="text-black text-[14px] leading-[24px]">Salut {athleteName},</Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Îți mulțumim pentru că ai trimis {isPendingChanges ? 'modificările tale' : 'profilul tău'} pentru aprobare.
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              După analiză, {isPendingChanges ? 'modificările tale necesită' : 'profilul tău necesită'} unele ajustări înainte de a putea fi {isPendingChanges ? 'aplicate' : 'publicat'}.
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              <strong>Motivul:</strong>
            </Text>
            <Section className="bg-gray-50 rounded-lg p-4 my-4">
              <Text className="text-black text-[14px] leading-[24px] m-0">
                {reason}
              </Text>
            </Section>
            <Text className="text-black text-[14px] leading-[24px]">
              Te rugăm să faci modificările necesare și să trimiți din nou {isPendingChanges ? 'modificările' : 'profilul'} pentru aprobare.
            </Text>
            <Section className="text-center mt-[32px] mb-[32px]">
              <Link
                className="text-[#fff] bg-[#CC5500] rounded text-[12px] font-semibold no-underline text-center px-5 py-3 inline-block"
                href={`${BASE_URL}/dashboard/athlete`}
              >
                Editează profilul
              </Link>
            </Section>
            <Text className="text-black text-[14px] leading-[24px]">
              <strong>Cum să îmbunătățești profilul:</strong>
            </Text>
            <Text className="text-black text-[14px] leading-[24px] ml-4">
              • Verifică că toate informațiile sunt complete și corecte
              <br />
              • Adaugă fotografii și video-uri relevante și de calitate
              <br />
              • Completează toate realizările sportive cu detalii precise
              <br />• Scrie răspunsuri detaliate la întrebările din secțiunea Story
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Suntem aici să te ajutăm să îți dezvolți profilul. Nu ezita să ne contactezi dacă ai întrebări.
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