import { Body, Container, Head, Html, Img, Link, Preview, Section, Text } from '@react-email/components'
import { Tailwind } from '@react-email/tailwind'
import { env } from '@/env'

export const BASE_URL = env.HOST_NAME

interface CampaignRejectedEmailProps {
  athleteName: string
  campaignId: string
  campaignTitle: string
  rejectionReason: string
}

export const CampaignRejectedEmail = ({
  athleteName,
  campaignTitle,
  campaignId,
  rejectionReason
}: CampaignRejectedEmailProps) => {
  const previewText = `Campania ta necesită ajustări`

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
            <Text className="text-black text-[14px] leading-[24px]">Salut {athleteName},</Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Îți mulțumim pentru că ai trimis campania de crowdfunding <strong>"{campaignTitle}"</strong> spre
              aprobare.
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              După o analiză atentă, campania ta necesită câteva ajustări înainte de a putea fi publicată pe platformă.
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              <strong>Motivul respingerii:</strong>
            </Text>
            <Section className="bg-gray-50 rounded-lg p-4 my-4">
              <Text className="text-black text-[14px] leading-[24px] m-0">{rejectionReason}</Text>
            </Section>
            <Text className="text-black text-[14px] leading-[24px]">
              <strong>Ce urmează?</strong>
            </Text>
            <Text className="text-black text-[14px] leading-[24px] ml-4">
              1. Revizuiește feedback-ul de mai sus
              <br />
              2. Editează campania ta din dashboard
              <br />
              3. Fă ajustările necesare
              <br />
              4. Retrimite campania spre aprobare
            </Text>
            <Section className="text-center mt-[32px] mb-[32px]">
              <Link
                className="text-[#fff] bg-[#CC5500] rounded text-[12px] font-semibold no-underline text-center px-5 py-3 inline-block"
                href={`${BASE_URL}/dashboard/athlete/campaigns/${campaignId}/edit`}
              >
                Editează campania
              </Link>
            </Section>
            <Text className="text-black text-[14px] leading-[24px]">
              <strong>Sfaturi pentru o campanie de succes:</strong>
            </Text>
            <Text className="text-black text-[14px] leading-[24px] ml-4">
              • Fii specific în descrierea obiectivului tău
              <br />
              • Detaliază clar cum vei folosi fondurile
              <br />
              • Asigură-te că perioada campaniei este realistă
              <br />
              • Verifică că suma totală este între 300 și 10.000 EUR
              <br />• Include informații despre competiția sau evenimentul sportiv
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Suntem aici să te ajutăm să îți atingi obiectivele sportive. Nu ezita să ne contactezi dacă ai întrebări
              sau ai nevoie de clarificări.
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Mult succes!
              <br />
              Echipa AthletePath
            </Text>
            <Text className="text-gray-500 text-[12px] leading-[20px] mt-[32px]">
              Pentru întrebări sau asistență, contactează-ne la{' '}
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

CampaignRejectedEmail.PreviewProps = {
  athleteName: 'Maria',
  campaignTitle: 'Participare la Campionatul European de Atletism',
  rejectionReason:
    'Obiectivul campaniei nu este suficient de detaliat. Te rugăm să specifici competiția exactă, data și locația evenimentului, precum și o defalcare mai clară a bugetului necesar.'
} as CampaignRejectedEmailProps

export default CampaignRejectedEmail
