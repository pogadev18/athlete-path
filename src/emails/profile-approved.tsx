import * as React from 'react'

import { Body, Container, Head, Hr, Html, Img, Link, Preview, Section, Tailwind, Text } from '@react-email/components'

import { env } from '@/env'
import { applicationName } from '@/app-config'

export const BASE_URL = env.HOST_NAME

export function ProfileApproved({
  athleteName
}: {
  athleteName: string
}) {
  return (
    <Html>
      <Head />
      <Preview>Profilul tău a fost aprobat!</Preview>
      <Tailwind>
        <React.Fragment>
          <Body className="bg-white my-auto mx-auto font-sans">
            <Container className="border border-solid border-[#eaeaea] rounded my-[40px] mx-auto p-[20px] w-[900px]">
              <Section className="mt-[32px]">
                <Img
                  src={`${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/misc/logo_AP.png`}
                  width="210"
                  height="30"
                  alt="Athlete Path Logo"
                  className="my-0 mx-auto"
                />
              </Section>

              <Section className="text-center mt-[32px] mb-[32px]">
                <Text className="text-black font-bold text-[24px] leading-[32px] mb-8">
                  🎉 Felicitări, {athleteName}!
                </Text>

                <Text className="text-black font-medium text-[16px] leading-[24px] mb-8">
                  Profilul tău a fost aprobat și este acum vizibil pe {applicationName}!
                </Text>

                <Text className="text-black font-medium text-[14px] leading-[24px] mb-8">
                  Acum poți începe să creezi campanii de strângere de fonduri și să îți dezvolți comunitatea de susținători.
                </Text>

                <Text className="text-black font-medium text-[14px] leading-[24px] mb-8">
                  <Link
                    href={`${BASE_URL}/dashboard/athlete`}
                    target="_blank"
                    className="text-[#fff] bg-[#CC5500] p-3 rounded-[10px] inline-block"
                  >
                    Accesează dashboard-ul
                  </Link>
                </Text>
              </Section>

              <Section className="text-center mt-[32px] mb-[32px]">
                <Text className="text-black font-medium text-[14px] leading-[24px] mb-4">
                  <strong>Următorii pași:</strong>
                </Text>
                <Text className="text-black text-[14px] leading-[24px] mb-2">
                  • Completează-ți povestea în secțiunea Story
                </Text>
                <Text className="text-black text-[14px] leading-[24px] mb-2">
                  • Adaugă mai multe fotografii și video-uri
                </Text>
                <Text className="text-black text-[14px] leading-[24px] mb-2">
                  • Creează prima ta campanie de strângere de fonduri
                </Text>
                <Text className="text-black text-[14px] leading-[24px] mb-2">
                  • Distribuie profilul cu familia și prietenii
                </Text>
              </Section>

              <Hr className="border border-solid border-[#eaeaea] my-[26px] mx-0 w-full" />

              <Text className="text-[#666666] text-[12px] leading-[24px] flex items-center justify-center">
                © 2025 {applicationName} S.R.L | Construim viitorul sportului românesc.
              </Text>
            </Container>
          </Body>
        </React.Fragment>
      </Tailwind>
    </Html>
  )
}