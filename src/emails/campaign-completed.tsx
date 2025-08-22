import { Body, Container, Head, Html, Img, Link, Preview, Section, Text } from '@react-email/components'
import { Tailwind } from '@react-email/tailwind'
import { env } from '@/env'

export const BASE_URL = env.HOST_NAME

interface CampaignCompletedEmailProps {
  athleteId: number
  athleteName: string
  campaignTitle: string
  campaignId: string
  totalRaisedAmount: number
  supportersCount: number
}

export const CampaignCompletedEmail = ({
  athleteId,
  athleteName,
  campaignTitle,
  campaignId,
  totalRaisedAmount,
  supportersCount
}: CampaignCompletedEmailProps) => {
  const previewText = `Felicitări! Campania ta "${campaignTitle}" a fost finalizată cu succes!`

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
            <Text className="text-black text-[14px] leading-[24px]">Am vești extraordinare pentru tine! 🎉</Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Campania ta de crowdfunding <strong>"{campaignTitle}"</strong> a atins obiectivul de 100% și a fost
              finalizată cu succes!
            </Text>
            <Section className="bg-gray-100 rounded-lg p-4 my-4">
              <Text className="text-black text-[14px] leading-[24px] m-0">
                <strong>Rezultatele campaniei:</strong>
              </Text>
              <Text className="text-black text-[14px] leading-[20px] m-0 mt-2">
                • Sumă strânsă: <strong>{totalRaisedAmount.toFixed(0)} EUR</strong>
                <br />
                • Număr susținători unici: <strong>{supportersCount}</strong>
                <br />
                • Status: <strong className="text-green-600">Completată cu succes ✓</strong>
              </Text>
            </Section>
            <Text className="text-black text-[14px] leading-[24px]">
              <strong>Pașii următori:</strong>
            </Text>
            <Text className="text-black text-[14px] leading-[24px] ml-4">
              1. Mulțumește susținătorilor tăi printr-un mesaj public
              <br />
              2. Ține-i la curent cu progresul tău sportiv
              <br />
              3. Echipa Athlete Path te va contacta pentru a folosi fondurile conform planului din campanie
              <br />
              4. Arată rezultatele obținute
            </Text>
            <Section className="text-center mt-[32px] mb-[32px]">
              <Link
                className="text-[#fff] bg-[#CC5500] rounded text-[12px] font-semibold no-underline text-center px-5 py-3 inline-block"
                href={`${BASE_URL}/athletes/${athleteId}/campaigns/${campaignId}`}
              >
                Vezi campania finalizată
              </Link>
            </Section>
            <Text className="text-black text-[14px] leading-[24px]">
              Felicitări pentru succesul campaniei tale! Suntem mândri să te avem în comunitatea AthletePath și așteptăm
              cu nerăbdare să vedem realizările tale sportive.
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Cu drag,
              <br />
              Echipa AthletePath
            </Text>
            <Text className="text-gray-500 text-[12px] leading-[20px] mt-[32px]">
              Dacă ai întrebări despre retragerea fondurilor sau ai nevoie de ajutor, contactează-ne la{' '}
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

CampaignCompletedEmail.PreviewProps = {
  athleteId: 123,
  athleteName: 'Maria',
  campaignTitle: 'Participare la Campionatul European de Atletism',
  campaignId: 'maria-popescu-campionat-european-2024',
  totalRaisedAmount: 5000,
  supportersCount: 42
} as CampaignCompletedEmailProps

export default CampaignCompletedEmail