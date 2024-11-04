import React from 'react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'
import { Tv2Icon } from 'lucide-react'

export const HeroSection = () => {
  return (
    <section
      className="relative hero h-screen flex justify-center items-center bg-[url('/hero_mobile_2.jpg')] l:bg-[url('/hero_desktop_2.jpg')] bg-center l:bg-right bg-cover bg-no-repeat"
      id="hero"
    >
      <div className="container">
        <div className="h-full text-center z-10 text-black">
          <div className="content relative flex flex-col l:flex-row items-center justify-center">
            <Image
              className="hidden l:block absolute l:top-[-160px] l:right-[230px] l:rotate-[130deg] z-10"
              src="/hero_arrow.svg"
              alt="Logo Image"
              width={200}
              height={100}
              priority
            />
            <div className="hero-text text-center l:text-left">
              <h1 className="text-3xl m:text-5xl font-bold l:!leading-[60px]">
                Champion Dreams: From Rookie to <span className="relative text-primary font-bold">Pro Star</span>
              </h1>
              <h2 className="text-2xl m:text-4xl mt-5 mb-10 l:!leading-[45px]">
                Susține tineri sportivi. <br className="hidden l:block" />
                Alimentează-le succesul. <br className="hidden l:block" />
                Împărtășește faima.
              </h2>
              <div className="buttons flex flex-col l:flex-row justify-center l:justify-start items-center gap-4">
                <Button className="bg-primary hover:bg-orange-600 w-[200px] inline-flex items-center" asChild>
                  <Link href="/join">Alătură-te acum</Link>
                </Button>
                <Button variant="outline" className="bg-transparent border-black w-[200px] inline-flex items-center">
                  <Tv2Icon className="mr-2" /> Vezi Intro
                </Button>
              </div>
            </div>
            <div className="hero-graphic mt-5 l:mt-0">
              <Image
                className="relative tranistion-all rounded-t-md hidden l:block"
                src="/hero_graphic.svg"
                alt="Logo Image"
                width={1000}
                height={100}
                priority
              />
              <Image
                className="relative rounded-t-md block l:hidden"
                src="/hero_graphic_mobile.svg"
                alt="Logo Image"
                width={1400}
                height={100}
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
