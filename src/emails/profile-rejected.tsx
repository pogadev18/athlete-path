import * as React from 'react'

import { Body, Container, Head, Hr, Html, Img, Link, Preview, Section, Tailwind, Text } from '@react-email/components'

import { env } from '@/env'
import { applicationName } from '@/app-config'

export const BASE_URL = env.HOST_NAME

export function ProfileRejected({
  athleteName,
  reason
}: {
  athleteName: string
  reason: string
}) {
  return (
    <Html>
      <Head />
      <Preview>Profilul tău necesită ajustări</Preview>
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
                  Bună, {athleteName}!
                </Text>

                <Text className="text-black font-medium text-[16px] leading-[24px] mb-8">
                  Profilul tău de pe {applicationName} necesită unele ajustări înainte de a putea fi publicat.
                </Text>

                <Text className="text-black font-medium text-[14px] leading-[24px] mb-8">
                  <strong>Motivul:</strong>
                </Text>
                
                <Section className="bg-[#f8f9fa] p-4 rounded-[8px] mb-8">
                  <Text className="text-black text-[14px] leading-[24px] margin-0">
                    {reason}
                  </Text>
                </Section>

                <Text className="text-black font-medium text-[14px] leading-[24px] mb-8">
                  Te rugăm să faci modificările necesare și să trimiți din nou profilul pentru aprobare.
                </Text>

                <Text className="text-black font-medium text-[14px] leading-[24px] mb-8">
                  <Link
                    href={`${BASE_URL}/dashboard/athlete`}
                    target="_blank"
                    className="text-[#fff] bg-[#CC5500] p-3 rounded-[10px] inline-block"
                  >
                    Editează profilul
                  </Link>
                </Text>
              </Section>

              <Section className="text-center mt-[32px] mb-[32px]">
                <Text className="text-black font-medium text-[14px] leading-[24px] mb-4">
                  <strong>Cum să îmbunătățești profilul:</strong>
                </Text>
                <Text className="text-black text-[14px] leading-[24px] mb-2">
                  • Verifică că toate informațiile sunt complete și corecte
                </Text>
                <Text className="text-black text-[14px] leading-[24px] mb-2">
                  • Adaugă fotografii și video-uri relevante și de calitate
                </Text>
                <Text className="text-black text-[14px] leading-[24px] mb-2">
                  • Completează toate realizările sportive cu detalii precise
                </Text>
                <Text className="text-black text-[14px] leading-[24px] mb-2">
                  • Scrie răspunsuri detaliate la întrebările din secțiunea Story
                </Text>
              </Section>

              <Section className="text-center mt-[32px] mb-[32px]">
                <Text className="text-black font-medium text-[14px] leading-[24px] mb-4">
                  Ai întrebări? Contactează-ne la <Link href="mailto:contact@athletepath.pro" className="text-[#CC5500]">contact@athletepath.pro</Link>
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