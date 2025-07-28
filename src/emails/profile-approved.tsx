import { Body, Container, Head, Html, Img, Link, Preview, Section, Text } from '@react-email/components'
import { Tailwind } from '@react-email/tailwind'
import { env } from '@/env'

export const BASE_URL = env.HOST_NAME

export function ProfileApproved({
  athleteName,
  isPendingChanges = false
}: {
  athleteName: string
  isPendingChanges?: boolean
}) {
  return (
    <Html>
      <Head />
      <Preview>{isPendingChanges ? 'Modificările tale au fost aprobate!' : 'Profilul tău a fost aprobat!'}</Preview>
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
            <Text className="text-black text-[14px] leading-[24px]">Avem vești extraordinare! 🎉</Text>
            <Text className="text-black text-[14px] leading-[24px]">
              {isPendingChanges 
                ? 'Modificările tale au fost aprobate și profilul tău a fost actualizat!'
                : 'Profilul tău a fost aprobat și este acum vizibil pe AthletePath!'
              }
            </Text>
            {!isPendingChanges && (
              <Text className="text-black text-[14px] leading-[24px]">
                Acum poți începe să creezi campanii de strângere de fonduri și să îți dezvolți comunitatea de susținători.
              </Text>
            )}
            <Section className="text-center mt-[32px] mb-[32px]">
              <Link
                className="text-[#fff] bg-[#CC5500] rounded text-[12px] font-semibold no-underline text-center px-5 py-3 inline-block"
                href={`${BASE_URL}/dashboard/athlete`}
              >
                Accesează dashboard-ul
              </Link>
            </Section>
            {isPendingChanges ? (
              <>
                <Text className="text-black text-[14px] leading-[24px]">
                  <strong>Ce înseamnă asta?</strong>
                </Text>
                <Text className="text-black text-[14px] leading-[24px] ml-4">
                  • Informațiile actualizate sunt acum vizibile pe profilul tău public
                  <br />
                  • Poți continua să actualizezi informațiile din dashboard
                  <br />
                  • Modificările viitoare vor fi supuse aceluiași proces de aprobare
                </Text>
              </>
            ) : (
              <>
                <Text className="text-black text-[14px] leading-[24px]">
                  <strong>Următorii pași:</strong>
                </Text>
                <Text className="text-black text-[14px] leading-[24px] ml-4">
                  • Completează-ți povestea în secțiunea Story
                  <br />
                  • Adaugă mai multe fotografii și video-uri
                  <br />
                  • Creează prima ta campanie de strângere de fonduri
                  <br />• Distribuie profilul cu familia și prietenii
                </Text>
              </>
            )}
            <Text className="text-black text-[14px] leading-[24px]">
              Mult succes cu noua ta călătorie pe AthletePath!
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