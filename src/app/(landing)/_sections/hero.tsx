import React from 'react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { IntroVideo } from '@/components/intro-video'
import { HeroImpactStats } from '@/components/hero-impact-stats'
// import { HeroAthleteSpotlight } from '@/components/hero-athlete-spotlight'
import { getPlatformStats } from '../_actions/get-platform-stats'
// import { getFeaturedAthletes } from '../_actions/get-featured-athletes'

export const HeroSection = async () => {
  // Fetch real data from database
  const [platformStats] = await Promise.all([getPlatformStats()])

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
              <h1 className="text-4xl m:text-5xl">Sponsorizează un sportiv. Creează un campion.</h1>

              {/* USP */}
              <div className="my-6">
                <p className="text-[25px] font-light mb-10">
                  Sprijină direct drumul sportivilor români către performanță: alege suma, lasă un mesaj de încurajare
                  și impactul tău ajunge imediat la atlet.
                </p>
              </div>

              {/* <h2 className="font-light mb-10 leading-[40px]">
                Transformă viitorii campioni <br /> prin susținerea ta.
              </h2> */}
              <div className="buttons flex flex-col 2l:flex-row justify-center 2l:justify-start items-center gap-4">
                <Button className="bg-primaryOrange hover:bg-orange-700 w-[280px]  inline-flex items-center" asChild>
                  <Link href="/athletes">Fii parte din poveste</Link>
                </Button>
                <IntroVideo />
              </div>
            </div>

            <div className="w-full 2l:max-w-md hero-expenses">
              {/* Display platform stats and featured athlete */}
              <div className="flex flex-col gap-6">
                {/* Platform Impact Stats */}
                <HeroImpactStats initialStats={platformStats} />

                {/* Featured Athlete Spotlight */}
                {/* {featuredAthletes.length > 0 && <HeroAthleteSpotlight athletes={featuredAthletes} />} */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
