import * as React from 'react'

import { Body, Container, Head, Hr, Html, Img, Link, Preview, Section, Tailwind, Text } from '@react-email/components'

import { env } from '@/env'
import { applicationName } from '@/app-config'

export const BASE_URL = env.HOST_NAME

export function VerifyEmail({
  token,
  athleteName,
  isParentEmail = false
}: {
  token: string
  athleteName?: string
  isParentEmail?: boolean
}) {
  return (
    <Html>
      <Head />
      <Preview>Verify your Email</Preview>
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

              {isParentEmail ? (
                <Section className="text-center mt-[32px] mb-[32px]">
                  <Text className="text-black font-medium text-[14px] leading-[24px] mb-8">
                    {`${athleteName} s-a înregistrat pe ${applicationName}.`}
                  </Text>

                  <Text className="text-black font-medium text-[14px] leading-[24px]">
                    Ați primit acest email deoarece {athleteName} s-a înregistrat pe {applicationName}. Dorim să vă
                    informăm că {athleteName} a primit de asemenea un email de confirmare cu un link pentru a-și
                    verifica adresa de email și contul.
                  </Text>
                </Section>
              ) : (
                <Section className="text-center mt-[32px] mb-[32px]">
                  <Text className="text-black font-medium text-[14px] leading-[24px] mb-8">
                    Accesează următorul link pentru a-ți verifica adresa de email și contul.
                  </Text>

                  <Text className="text-black font-medium text-[14px] leading-[24px]">
                    <Link
                      href={`${BASE_URL}/api/login/verify-email?token=${token}`}
                      target="_blank"
                      className="text-[#fff] bg-[#CC5500] p-2 rounded-[10px]"
                    >
                      Verifică email
                    </Link>
                  </Text>
                </Section>
              )}

              <Section className="text-center mt-[32px] mb-[32px]">
                <Text className="text-black font-medium text-[14px] leading-[24px]">
                  {isParentEmail ? (
                    <>
                      Atașat vei găsi formularul de consimțământ care trebuie completat și semnat de către
                      părinte/tutore, dacă atletul este minor.
                    </>
                  ) : (
                    <>
                      Atașat vei găsi formularul de consimțământ care trebuie completate și semnat de către atlet, dacă
                      este major sau de către părinte/tutore, dacă atletul este minor.
                    </>
                  )}
                </Text>

                <Text className="text-black font-medium text-[14px] leading-[24px] mb-8">
                  Vă rugăm să completați formularul corespunzător situației și să îl trimiteți la adresa de e-mail
                  contact@athletepath.pro, având ca subiect: “Consimțământ Atlet – NUME_ATLET”.
                </Text>
                <Text className="text-black font-medium text-[14px] leading-[24px] mb-8">
                  Vă mulțumim! Revenim cu un răspuns imediat ce contul a fost aprobat.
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
