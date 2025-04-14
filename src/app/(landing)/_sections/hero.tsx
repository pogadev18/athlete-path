import React from 'react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { IntroVideo } from '@/components/intro-video'
import { ACTIVE_ATHLETES } from '@/util/athletes'
import { AthleteCard } from '@/components/athlete-card'

import { CampaignProgressWithData } from '@/components/campaign'
import { cachedCampaignProgress } from '@/components/campaign/actions'
import { ACTIVE_ATHLETES } from '@/util/constants'
import { AthleteCard } from '@/components/athlete-card'

export const HeroSection = async () => {




export const HeroSection = async () => {
  const campaign = ACTIVE_ATHLETES[0].campaign
  const totalNeeded = campaign.needs.reduce((sum, need) => sum + need.amount, 0)
  const campaignProgressFromDB = await cachedCampaignProgress({
    campaignId: campaign.id,
    totalNeeded
  })

  const campaignProgressData = campaignProgressFromDB[0]

  return (
    <section
      className="relative py-10 2l:py-0 hero 2l:h-screen flex justify-center items-center bg-flashWhite"
      id="hero"
    >
      <div className="container">
        <div className="h-full text-center z-10 text-black">
          <div className="content relative flex flex-col gap-10 2l:gap-0 2l:flex-row items-center justify-center">
            {/* Texts (title, USP, CTAs) */}
            <div className="hero-text text-center 2l:text-left max-w-2xl">
              <h1 className="text-4xl m:text-5xl">
                De la pasiune la glorie: construim următoarea generație de campioni
              </h1>

              {/* USP */}
              <div className="my-6">
                <p className="leading-relaxed 2l:max-w-xl 2l:text-left font-medium">
                  Transformăm modul în care
                  <span className="inline-block m:inline relative px-1 mx-1">
                    <span className="relative z-10">sportivii</span>
                    <span className="absolute bottom-[-2px] left-0 w-full h-[4px] bg-primaryOrange"></span>
                  </span>
                  își ating potențialul maxim, prin crearea primului
                  <span className="inline-block m:inline relative px-1 mx-1">
                    <span className="relative z-10">ecosistem,</span>
                    <span className="absolute bottom-[-2px] left-0 w-full h-[4px] bg-primaryOrange"></span>
                  </span>
                  de tip crowdfunding, care unește suportul financiar cu
                  <span className="inline-block m:inline relative px-1 mx-1">
                    <span className="relative z-10">dezvoltarea completă</span>
                    <span className="absolute bottom-[-2px] left-0 w-full h-[4px] bg-primaryOrange"></span>
                  </span>
                  a carierei lor.
                </p>
              </div>

              <h2 className="font-light mb-10 leading-[40px]">
                Transformă viitorii campioni <br /> prin susținerea ta.
              </h2>
              <div className="buttons flex flex-col 2l:flex-row justify-center 2l:justify-start items-center gap-4">
                <Button className="bg-primaryOrange hover:bg-orange-700 w-[280px]  inline-flex items-center" asChild>
                  <Link href="/athletes">Susține un atlet</Link>
                </Button>
                <IntroVideo />
              </div>
            </div>

            {/* ExpenseList, etc...*/}
            <div className="w-full hero-expenses">
              {/* Progress Section */}
              <AthleteCard {...ACTIVE_ATHLETES[0]} className="mt-10" isOnHero buttonText="Vezi detalii" />
              <div className="mt-5">
                <SocialProof />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
