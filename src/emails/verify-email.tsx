import * as React from 'react'

import { Body, Container, Head, Hr, Html, Img, Link, Preview, Section, Text } from '@react-email/components'
import { Tailwind } from '@react-email/tailwind'

import { env } from '@/env'
import { applicationName } from '@/app-config'

export const BASE_URL = env.HOST_NAME

export function VerifyEmail({
  token,
  athleteName,
  isParentEmail = false,
  includeDocuments = false
}: {
  token: string
  athleteName?: string
  isParentEmail?: boolean
  includeDocuments?: boolean
}) {
  return (
    <Html>
      <Head />
      <Preview>Verify your Email</Preview>
      <Tailwind>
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
              <>
                <Text className="text-black text-[14px] leading-[24px]">Salut,</Text>
                <Text className="text-black text-[14px] leading-[24px]">
                  {athleteName} s-a înregistrat pe AthletePath.
                </Text>
                <Text className="text-black text-[14px] leading-[24px]">
                  Ați primit acest email deoarece {athleteName} s-a înregistrat pe platforma noastră. Dorim să vă
                  informăm că {athleteName} a primit de asemenea un email de confirmare cu un link pentru a-și verifica
                  adresa de email și contul.
                </Text>
              </>
            ) : (
              <>
                <Text className="text-black text-[14px] leading-[24px]">Salut {athleteName ? athleteName : ''},</Text>
                <Text className="text-black text-[14px] leading-[24px]">
                  Bun venit pe AthletePath! Pentru a-ți activa contul, te rog să îți verifici adresa de email.
                </Text>
                <Text className="text-black text-[14px] leading-[24px]">
                  Apasă pe butonul de mai jos pentru a-ți verifica contul:
                </Text>
                <Section className="text-center mt-[32px] mb-[32px]">
                  <Link
                    className="text-[#fff] bg-[#CC5500] rounded text-[12px] font-semibold no-underline text-center px-5 py-3 inline-block"
                    href={`${BASE_URL}/api/login/verify-email?token=${token}`}
                  >
                    Verifică email-ul
                  </Link>
                </Section>
              </>
            )}

            {includeDocuments && (
              <>
                <Text className="text-black text-[14px] leading-[24px]">
                  {isParentEmail
                    ? 'Atașat vei găsi formularul de consimțământ care trebuie completat și semnat de către părinte/tutore, dacă atletul este minor.'
                    : 'Atașat vei găsi formularul de consimțământ care trebuie completat și semnat de către atlet, dacă este major sau de către părinte/tutore, dacă atletul este minor.'}
                </Text>
                <Text className="text-black text-[14px] leading-[24px]">
                  Vă rugăm să completați formularul corespunzător situației și să îl trimiteți la{' '}
                  <Link href="mailto:contact@athletepath.com" className="text-primaryOrange underline">
                    contact@athletepath.com
                  </Link>
                  , având ca subiect: "Consimțământ Atlet – NUME_ATLET".
                </Text>
                <Text className="text-black text-[14px] leading-[24px]">
                  Vă mulțumim! Revenim cu un răspuns imediat ce contul a fost aprobat.
                </Text>
              </>
            )}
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
