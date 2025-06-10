import React from 'react'
import Image from 'next/image'
import { env } from '@/env'

export const AboutAV = () => {
  return (
    <section className="mb-16">
      <div className="bg-white rounded-2xl shadow-md p-8 m:p-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-6 text-center">Despre partenerul nostru</h2>
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="m:col-span-1">
              <div className="">
                <Image
                  width={260}
                  height={180}
                  src={`${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/team/andrada.jpeg`}
                  alt="Andrada Vincze"
                  className="object-cover rounded-md"
                />
              </div>
            </div>
            <div className="m:col-span-2">
              <h2 className="mb-2">Andrada Vincze</h2>
              <h3 className="mb-4">Psiholog sportiv</h3>
              <p className="mb-4">
                Andrada Vincze este specialist în psihologie sportivă aplicată și a început să lucreze cu sportivi din
                2016. Ea lucrează cu sportivi, antrenori și părinți în diferite formate. În sesiuni individuale, sesiuni
                de grup sau ateliere, ea este dedicată să facă călătoria prin mediul sportiv mai ordonată și mai
                sănătoasă pentru toată lumea. Definiția succesului pentru ea înglobează sănătatea mintală, dezvoltarea
                umană și relațiile sănătoase pe lângă medalii și meciuri câștigate.
              </p>
              <p className="mb-4">
                Andrada a fost o sportivă de performanță și membră a echipei naționale de tenis de masă în anii ei de
                juniori. Ulterior, a obținut o dublă diplomă de licență, în educație fizică și sport și în psihologie,
                un master în psihologie și în prezent este doctorand la Universitatea din București, Facultatea de
                Psihologie și Științe ale Educației. Îmbinând cele două domenii, sport și psihologie, îi aduce bucurie!
              </p>
              <p>
                Ceea ce iubește în slujba ei sunt schimbările pozitive mici, dar vizibile; lucrurile mărunte pe care
                ieri nu le-au stăpânit oamenii cu care lucrează, dar care acum sunt la locul lor. Ea îmbină munca sa
                practică cu cercetarea pentru a realiza cele mai eficiente intervenții.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
