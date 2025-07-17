import { Body, Container, Head, Html, Img, Link, Preview, Section, Text } from '@react-email/components'
import { Tailwind } from '@react-email/tailwind'

interface CampaignApprovedEmailProps {
  athleteName: string
  campaignObjective: string
  campaignId: string
}

export const CampaignApprovedEmail = ({
  athleteName,
  campaignObjective,
  campaignId
}: CampaignApprovedEmailProps) => {
  const previewText = `Campania ta "${campaignObjective}" a fost aprobată!`

  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Tailwind>
        <Body className="bg-white my-auto mx-auto font-sans px-2">
          <Container className="border border-solid border-[#eaeaea] rounded my-[40px] mx-auto p-[20px] max-w-[465px]">
            <Section className="mt-[32px]">
              <Img
                src={`${process.env.NEXT_PUBLIC_APP_URL}/logo.png`}
                width="40"
                height="40"
                alt="AthletePath"
                className="my-0 mx-auto"
              />
            </Section>
            <Text className="text-black text-[14px] leading-[24px]">
              Salut {athleteName},
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Am vești extraordinare! 🎉
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Campania ta de crowdfunding <strong>"{campaignObjective}"</strong> a fost aprobată și este acum activă pe platformă!
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Aceasta înseamnă că:
            </Text>
            <Text className="text-black text-[14px] leading-[24px] ml-4">
              • Campania ta este vizibilă publicului<br />
              • Susținătorii pot începe să contribuie<br />
              • Poți distribui link-ul campaniei către prieteni și familie<br />
              • Vei primi notificări pentru fiecare contribuție
            </Text>
            <Section className="text-center mt-[32px] mb-[32px]">
              <Link
                className="bg-[#000000] rounded text-white text-[12px] font-semibold no-underline text-center px-5 py-3 inline-block"
                href={`${process.env.NEXT_PUBLIC_APP_URL}/campaigns/${campaignId}`}
              >
                Vezi campania ta
              </Link>
            </Section>
            <Text className="text-black text-[14px] leading-[24px]">
              <strong>Pași următori pentru succesul campaniei:</strong>
            </Text>
            <Text className="text-black text-[14px] leading-[24px] ml-4">
              1. Distribuie link-ul campaniei pe rețelele sociale<br />
              2. Trimite mesaje personalizate către potențiali susținători<br />
              3. Actualizează regular susținătorii cu progresul tău<br />
              4. Mulțumește public susținătorilor tăi
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Link-ul campaniei tale:<br />
              <Link href={`${process.env.NEXT_PUBLIC_APP_URL}/campaigns/${campaignId}`} className="text-blue-600 no-underline">
                {process.env.NEXT_PUBLIC_APP_URL}/campaigns/{campaignId}
              </Link>
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Mult succes cu campania ta! Suntem alături de tine în această călătorie.
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Cu drag,<br />
              Echipa AthletePath
            </Text>
            <Text className="text-gray-500 text-[12px] leading-[20px] mt-[32px]">
              Dacă ai întrebări sau ai nevoie de ajutor, nu ezita să ne contactezi la{' '}
              <Link href="mailto:support@athletepath.com" className="text-blue-600 no-underline">
                support@athletepath.com
              </Link>
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}

CampaignApprovedEmail.PreviewProps = {
  athleteName: 'Maria',
  campaignObjective: 'Participare la Campionatul European de Atletism',
  campaignId: 'maria-popescu-campionat-european-2024'
} as CampaignApprovedEmailProps

export default CampaignApprovedEmail