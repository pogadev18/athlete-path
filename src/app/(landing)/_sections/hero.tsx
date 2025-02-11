import React from 'react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'
import { Tv2Icon, ChevronRight, Users, Star, Heart, Quote, InfoIcon } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

const ExpenseList = () => {
  const expenses = [
    {
      title: 'Cantonament de 2 săptămâni',
      amount: 500
    },
    {
      title: 'Program de nutriție personalizat',
      amount: 250
    },
    {
      title: 'Deplasare la campionatele naționale',
      amount: 300
    }
  ]

  const totalNeeded = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const amountRaised = 758
  const progressPercentage = Math.min((amountRaised / totalNeeded) * 100, 100)

  return (
    <div className="w-full m:w-[620px] m:m-auto 2l:w-[640px] p-4 sm:p-6 bg-white rounded-lg shadow-md">
      {/* Main Title */}
      <h3 className="text-left text-2xl leading-relaxed font-bold mb-4 text-orange-700">
        Adina | Atletă - Campioană națională
      </h3>

      {/* Expenses List */}
      <div className="space-y-4">
        {expenses.map((expense, index) => (
          <div key={index} className="grid grid-cols-[auto,1fr,auto] items-center">
            <span className="text-orange-700">
              <ChevronRight />
            </span>
            <p className="leading-tight text-left">{expense.title}</p>
            <p className="whitespace-nowrap">{expense.amount}€</p>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-gray-300 my-4"></div>

      {/* Total */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-2xl leading-relaxed font-bold text-orange-700">Total Necesar</h3>
        <span className="text-base sm:text-lg text-orange-700 whitespace-nowrap font-bold">
          {totalNeeded.toLocaleString()}€
        </span>
      </div>

      {/* Progress Section */}
      <div className="bg-orange-50/50 rounded-lg p-3 sm:p-4">
        <div className="flex justify-between mb-2">
          <p>Progres</p>
          <span className="text-orange-700">{progressPercentage.toFixed(0)}%</span>
        </div>
        <div className="h-2 bg-gray-300 rounded-full mb-2">
          <div
            className="h-full bg-orange-700 rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        <p className="flex justify-between">
          <span>{amountRaised}€ strânși</span>
          <span className="whitespace-nowrap">din {totalNeeded.toLocaleString()}€</span>
        </p>
      </div>
    </div>
  )
}

const SocialProof = () => {
  return (
    <div className="pt-2">
      {/* Stats Bar with Icons */}
      <div className="flex flex-col l:flex-row l:items-center justify-center gap-3 l:gap-6 text-sm mb-8 bg-white/50 py-3 px-3 l:px-0 rounded-lg">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="flex items-center gap-2">
                <InfoIcon size={16} className="text-orange-700" />
                <p className="font-bold text-sm">Program Fondator </p>
              </div>
            </TooltipTrigger>
            <TooltipContent>Primii 15 sportivi și susținători beneficiază de avantaje exclusive.</TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <div className="flex items-center gap-2 text-sm">
          <Users size={16} className="text-orange-700" />
          <span>3 / 15 Atleți</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Heart size={16} className="text-orange-700" />
          <span>5 / 15 Susținători</span>
        </div>
      </div>

      {/* Testimonials with Enhanced Visual Elements */}
      {/* <div className="grid grid-cols-2 gap-4">
        <div className="bg-white/50 p-4 rounded-lg relative">
          <Quote size={16} className="absolute text-orange-700/20 top-2 left-2" />
          <blockquote className="text-sm pt-3">
            <p className="mb-3">
              "Sunt mândru să pot susține următoarea generație de campioni. Fiecare contribuție contează."
            </p>
            <footer className="text-sm flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-orange-700/10 flex items-center justify-center">
                <span className="text-orange-700 font-medium">A</span>
              </div>
              Alexandru M.
            </footer>
          </blockquote>
        </div>

        <div className="bg-white/50 p-4 rounded-lg relative">
          <Quote size={16} className="absolute text-orange-700/20 top-2 left-2" />
          <blockquote className="text-sm pt-3">
            <p className="mb-3">
              "Am văzut determinarea acestor atleți și știu că investiția în ei va aduce rezultate."
            </p>
            <footer className="text-sm flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-orange-700/10 flex items-center justify-center">
                <span className="text-orange-700 font-medium">M</span>
              </div>
              Maria D.
            </footer>
          </blockquote>
        </div>
      </div> */}

      {/* Optional Trust Indicators */}
      {/* <div className="flex items-center justify-center gap-2 mt-6 text-xs text-gray-500">
        <span>Plăți securizate prin</span>
        <img src="/api/placeholder/80/24" alt="Payment processors" className="opacity-50" />
      </div> */}
    </div>
  )
}

export const HeroSection = () => {
  return (
    <section
      className="relative py-10 2l:py-0 hero 2l:h-screen flex justify-center items-center bg-gradient-to-r from-slate-50 to-slate-200"
      id="hero"
    >
      <div className="container">
        <div className="h-full text-center z-10 text-black">
          <div className="content relative flex flex-col gap-10 2l:gap-0 2l:flex-row items-center justify-center">
            <Image
              className="hidden l:block absolute l:top-[-210px] l:right-[230px] l:rotate-[130deg] z-10"
              src="/hero_arrow.svg"
              alt="Logo Image"
              width={200}
              height={100}
              priority
            />
            {/* Texts (title, USP, CTAs) */}
            <div className="hero-text text-center 2l:text-left max-w-2xl">
              <h1 className="text-3xl m:text-5xl font-bold l:!leading-[60px]">
                De la pasiune la glorie: construim următoarea generație de campioni
              </h1>

              {/* USP */}
              <div className="my-6">
                <p className="leading-relaxed 2l:max-w-xl 2l:text-left font-medium">
                  Transformăm modul în care
                  <span className="inline-block m:inline relative px-1 mx-1">
                    <span className="relative z-10">sportivii</span>
                    <span className="absolute bottom-[-2px] left-0 w-full h-[4px] bg-orange-400/60"></span>
                  </span>
                  își ating potențialul maxim, prin crearea primului
                  <span className="inline-block m:inline relative px-1 mx-1">
                    <span className="relative z-10">ecosistem</span>
                    <span className="absolute bottom-[-2px] left-0 w-full h-[4px] bg-orange-400/60"></span>
                  </span>
                  care unește suportul financiar cu
                  <span className="inline-block m:inline relative px-1 mx-1">
                    <span className="relative z-10">dezvoltarea completă</span>
                    <span className="absolute bottom-[-2px] left-0 w-full h-[4px] bg-orange-400/60"></span>
                  </span>
                  a carierei lor.
                </p>
              </div>

              <h2 className="text-2xl font-light m:text-4xl mb-10 2l:!leading-[54px]">
                Susține viitorii campioni. <br className="hidden l:block" />
                Contribuie la dezvoltarea lor. <br className="hidden l:block" />
                Fii parte din transformarea sportului.
              </h2>
              <div className="buttons flex flex-col 2l:flex-row justify-center 2l:justify-start items-center gap-4">
                <Button
                  className="bg-primary hover:bg-orange-600 w-[290px] l:w-[200px] inline-flex items-center"
                  asChild
                >
                  <Link href="/#athletes">Susține un atlet</Link>
                </Button>
                <Button variant="outline" className="bg-transparent border-black w-[315px] inline-flex items-center">
                  <Tv2Icon className="mr-2" /> Descoperă povestea din spatele Athlete Path
                </Button>
              </div>
            </div>

            {/* ExpenseList, etc...*/}
            <div className="w-full hero-expenses">
              <ExpenseList />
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
