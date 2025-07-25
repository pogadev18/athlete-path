import { Body, Container, Head, Html, Img, Link, Preview, Section, Text } from '@react-email/components'
import { Tailwind } from '@react-email/tailwind'
import { env } from '@/env'

export const BASE_URL = env.HOST_NAME

export function ResetPasswordEmail({ token }: { token: string }) {
  const previewText = 'Resetează parola contului tău'
  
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
            <Text className="text-black text-[14px] leading-[24px]">Salut,</Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Ai solicitat resetarea parolei pentru contul tău AthletePath.
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Apasă pe butonul de mai jos pentru a crea o parolă nouă:
            </Text>
            <Section className="text-center mt-[32px] mb-[32px]">
              <Link
                className="text-[#fff] bg-[#CC5500] rounded text-[12px] font-semibold no-underline text-center px-5 py-3 inline-block"
                href={`${BASE_URL}/reset-password?token=${token}`}
              >
                Resetează parola
              </Link>
            </Section>
            <Text className="text-black text-[14px] leading-[24px]">
              <strong>Important:</strong> Acest link este valabil pentru o singură utilizare și expiră în 1 oră.
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Dacă nu ai solicitat resetarea parolei, te rugăm să ignori acest email. Parola ta va rămâne neschimbată.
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
