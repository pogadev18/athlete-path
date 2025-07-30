import { Body, Container, Head, Html, Img, Link, Preview, Section, Text } from '@react-email/components'
import { Tailwind } from '@react-email/tailwind'
import { env } from '@/env'

export const BASE_URL = env.HOST_NAME

interface CampaignExpiredEmailProps {
  athleteId: number
  athleteName: string
  campaignTitle: string
  campaignId: string
  totalRaisedAmount: number
  targetAmount: number
  supportersCount: number
  progressPercentage: number
}

export const CampaignExpiredEmail = ({
  athleteId,
  athleteName,
  campaignTitle,
  campaignId,
  totalRaisedAmount,
  targetAmount,
  supportersCount,
  progressPercentage
}: CampaignExpiredEmailProps) => {
  const previewText = `Campania ta "${campaignTitle}" s-a încheiat`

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
              Campania ta de crowdfunding <strong>"{campaignTitle}"</strong> a ajuns la termenul limită și a fost
              încheiată.
            </Text>
            <Section className="bg-gray-100 rounded-lg p-4 my-4">
              <Text className="text-black text-[14px] leading-[24px] m-0">
                <strong>Rezultatele campaniei:</strong>
              </Text>
              <Text className="text-black text-[14px] leading-[20px] m-0 mt-2">
                • Sumă strânsă: <strong>{totalRaisedAmount.toFixed(2)} EUR</strong> din {targetAmount.toFixed(2)} EUR
                <br />
                • Procent atins: <strong>{progressPercentage.toFixed(1)}%</strong>
                <br />
                • Număr susținători: <strong>{supportersCount}</strong>
                <br />
                • Status: <strong className="text-orange-600">Expirată</strong>
              </Text>
            </Section>
            {totalRaisedAmount > 0 ? (
              <>
                <Text className="text-black text-[14px] leading-[24px]">
                  Deși nu ai atins obiectivul complet, ai reușit să strângi{' '}
                  <strong>{totalRaisedAmount.toFixed(2)} EUR</strong> de la {supportersCount} susținători care cred în
                  tine!
                </Text>
                <Text className="text-black text-[14px] leading-[24px]">
                  <strong>Ce urmează:</strong>
                </Text>
                <Text className="text-black text-[14px] leading-[24px] ml-4">
                  1. Mulțumește susținătorilor pentru sprijinul acordat
                  <br />
                  2. Echipa Athlete Path te va contacta pentru a folosi fondurile conform planului din campanie
                  <br />
                  3. Ține-i la curent cu progresul tău
                  <br />
                  4. Poți crea o nouă campanie în viitor pentru a-ți atinge obiectivele
                </Text>
              </>
            ) : (
              <>
                <Text className="text-black text-[14px] leading-[24px]">
                  Din păcate, campania ta nu a reușit să atragă susținători în perioada activă. Nu te descuraja! Multe
                  campanii de succes au început cu încercări care nu au dat roade.
                </Text>
                <Text className="text-black text-[14px] leading-[24px]">
                  <strong>Recomandări pentru viitor:</strong>
                </Text>
                <Text className="text-black text-[14px] leading-[24px] ml-4">
                  1. Analizează ce ar putea fi îmbunătățit în prezentarea campaniei
                  <br />
                  2. Construiește o comunitate mai mare înainte de lansare
                  <br />
                  3. Pregătește o strategie de promovare mai amplă
                  <br />
                  4. Solicită feedback de la comunitatea AthletePath
                </Text>
              </>
            )}
            <Section className="text-center mt-[32px] mb-[32px]">
              <Link
                className="text-[#fff] bg-[#CC5500] rounded text-[12px] font-semibold no-underline text-center px-5 py-3 inline-block"
                href={`${BASE_URL}/athletes/${athleteId}/campaigns/${campaignId}`}
              >
                Vezi detaliile campaniei
              </Link>
            </Section>
            <Text className="text-black text-[14px] leading-[24px]">
              Nu renunța! Fiecare mare campion a avut momente dificile în carieră. Suntem aici să te sprijinim în
              continuare.
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Cu drag,
              <br />
              Echipa AthletePath
            </Text>
            <Text className="text-gray-500 text-[12px] leading-[20px] mt-[32px]">
              Dacă ai întrebări sau ai nevoie de sfaturi pentru o viitoare campanie, contactează-ne la{' '}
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

CampaignExpiredEmail.PreviewProps = {
  athleteId: 123,
  athleteName: 'Maria',
  campaignTitle: 'Participare la Campionatul European de Atletism',
  campaignId: 'maria-popescu-campionat-european-2024',
  totalRaisedAmount: 3500,
  targetAmount: 5000,
  supportersCount: 28,
  progressPercentage: 70
} as CampaignExpiredEmailProps

export default CampaignExpiredEmail