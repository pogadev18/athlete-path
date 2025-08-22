import { Body, Container, Head, Html, Img, Link, Preview, Section, Text } from '@react-email/components'
import { Tailwind } from '@react-email/tailwind'
import { env } from '@/env'

export const BASE_URL = env.HOST_NAME

export function ProfileApprovedParent({
  parentName,
  athleteName,
  athleteId,
  isPendingChanges = false
}: {
  parentName?: string
  athleteName: string
  athleteId: number
  isPendingChanges?: boolean
}) {
  return (
    <Html>
      <Head />
      <Preview>
        {isPendingChanges
          ? `Modificările profilului pentru ${athleteName} au fost aprobate`
          : `Profilul sportivului ${athleteName} a fost aprobat pe AthletePath`}
      </Preview>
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

            <Text className="text-black text-[14px] leading-[24px]">
              {parentName ? `Bună ziua ${parentName},` : 'Bună ziua,'}
            </Text>

            <Text className="text-black text-[14px] leading-[24px]">
              Vă informăm că{' '}
              {isPendingChanges
                ? `modificările profilului sportivului ${athleteName} au fost aprobate și actualizate pe platforma AthletePath.`
                : `profilul sportivului ${athleteName} a fost aprobat și este acum activ pe platforma AthletePath.`}
            </Text>

            <Text className="text-black text-[14px] leading-[24px]">
              <strong>Ce înseamnă AthletePath?</strong>
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              AthletePath este un ecosistem pentru sportivii români care combina campanii de crowdfunding cu access la
              specialiști. Practic, ajutăm sportivii nu doar cu finanțare, dar și cu acces la psihologi sportivi,
              clinici medicale, și alți parteneri care să le fie alături în cariera lor.
            </Text>

            <Text className="text-black text-[14px] leading-[24px]">
              <strong>Rolul dumneavoastră ca părinte:</strong>
            </Text>
            <Text className="text-black text-[14px] leading-[24px] ml-4">
              • Monitorizați activitatea copilului dumneavoastră pe platformă
              <br />
              • Verificați campaniile de strângere de fonduri înainte de lansare
              <br />• Asigurați-vă că informațiile publicate sunt adecvate
            </Text>

            <Section className="text-center mt-[32px] mb-[32px]">
              <Link
                className="text-[#fff] bg-[#CC5500] rounded text-[12px] font-semibold no-underline text-center px-5 py-3 inline-block"
                href={`${BASE_URL}/athletes/${athleteId}`}
              >
                Vizualizați profilul sportivului
              </Link>
            </Section>

            <Text className="text-black text-[14px] leading-[24px]">
              <strong>Siguranța pe platformă:</strong>
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              • Toate profilurile sunt verificate de echipa noastră înainte de aprobare
              <br />
              • Platforma respectă legislația GDPR privind protecția datelor
              <br />• Tranzacțiile sunt procesate securizat prin Stripe
            </Text>

            <Text className="text-black text-[14px] leading-[24px]">
              Vă recomandăm să discutați cu {athleteName} despre utilizarea responsabilă a platformei și să monitorizați
              periodic activitatea acestuia.
            </Text>

            <Text className="text-black text-[14px] leading-[24px]">
              Cu stimă,
              <br />
              Echipa AthletePath
            </Text>

            <Text className="text-gray-500 text-[12px] leading-[20px] mt-[32px]">
              Pentru întrebări sau nelămuriri, ne puteți contacta la{' '}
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
