import * as React from 'react'

import { Body, Container, Head, Hr, Html, Img, Link, Preview, Section, Text } from '@react-email/components'
import { Tailwind } from '@react-email/tailwind'

import { env } from '@/env'
import { applicationName } from '@/app-config'

export function ConsentDocumentsEmail({
  athleteName,
  isParentEmail = false
}: {
  athleteName: string
  isParentEmail?: boolean
}) {
  return (
    <Html>
      <Head />
      <Preview>Documente de consimțământ - {applicationName}</Preview>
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
                  {athleteName} a finalizat procesul de înregistrare pe AthletePath.
                </Text>
                <Text className="text-black text-[14px] leading-[24px]">
                  Atașat găsiți formularul de consimțământ pentru minori care trebuie completat și semnat de către 
                  dumneavoastră în calitate de părinte/tutore.
                </Text>
              </>
            ) : (
              <>
                <Text className="text-black text-[14px] leading-[24px]">Salut {athleteName},</Text>
                <Text className="text-black text-[14px] leading-[24px]">
                  Felicitări pentru finalizarea înregistrării pe AthletePath!
                </Text>
                <Text className="text-black text-[14px] leading-[24px]">
                  Atașat găsești documentele de consimțământ care trebuie completate și semnate.
                </Text>
              </>
            )}

            <Text className="text-black text-[14px] leading-[24px]">
              <strong>Pași de urmat:</strong>
            </Text>
            <ol className="text-black text-[14px] leading-[24px]">
              <li>Descarcă documentele atașate</li>
              <li>Completează și semnează formularul corespunzător</li>
              <li>Scanează sau fotografiază documentul semnat</li>
              <li>
                Trimite-l la{' '}
                <Link href="mailto:contact@athletepath.pro" className="text-primaryOrange underline">
                  contact@athletepath.pro
                </Link>
                {' '}cu subiectul: "Consimțământ Atlet – {athleteName}"
              </li>
            </ol>

            <Text className="text-black text-[14px] leading-[24px]">
              După primirea și verificarea documentelor, profilul va fi activat și vei putea începe să îți 
              construiești povestea de succes pe AthletePath!
            </Text>

            <Hr className="border-[#eaeaea] my-[26px] mx-0 w-full" />

            <Text className="text-black text-[14px] leading-[24px]">
              Cu drag,
              <br />
              Echipa AthletePath
            </Text>

            <Text className="text-gray-500 text-[12px] leading-[20px] mt-[32px]">
              Dacă ai întrebări sau ai nevoie de ajutor, nu ezita să ne contactezi la{' '}
              <Link href="mailto:contact@athletepath.pro" className="text-primaryOrange underline">
                contact@athletepath.pro
              </Link>
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}