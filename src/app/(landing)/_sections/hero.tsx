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
      title: 'Pantofi profesionali de alergare',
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
    <div className="w-full l:w-[640px] p-4 sm:p-6 bg-white rounded-lg shadow-md">
      {/* Main Title */}
      <h2 className="text-left text-lg l:text-2xl font-bold mb-4 text-orange-700">
        Adina | Atletă - Campioană națională
      </h2>

      {/* Expenses List */}
      <div className="space-y-4">
        {expenses.map((expense, index) => (
          <div key={index} className="grid grid-cols-[auto,1fr,auto] items-center">
            <span className="text-orange-700">
              <ChevronRight />
            </span>
            <p className="leading-tight text-left l:text-xl">{expense.title}</p>
            <p className="whitespace-nowrap">{expense.amount} €</p>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-gray-300 my-4"></div>

      {/* Total */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-base l:text-2xl font-bold text-orange-700">Total Necesar</h3>
        <span className="text-base sm:text-lg text-orange-700 whitespace-nowrap font-bold">
          {totalNeeded.toLocaleString()} €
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
        <div className="flex justify-between text-sm">
          <span>{amountRaised} € strânși</span>
          <span className="whitespace-nowrap">din {totalNeeded.toLocaleString()} €</span>
        </div>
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
              <div className="flex items-center gap-2 underline">
                <InfoIcon size={16} className="text-orange-700" />
                <span className="font-medium">Program Fondator </span>
              </div>
            </TooltipTrigger>
            <TooltipContent>Primii 20 de sportivi și susținători beneficiază de avantaje exclusive.</TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <div className="flex items-center gap-2">
          <Users size={16} className="text-orange-700" />
          <span>3 Atleți</span>
        </div>
        <div className="flex items-center gap-2">
          <Heart size={16} className="text-orange-700" />
          <span>5 Susținători</span>
        </div>
      </div>

      {/* Testimonials with Enhanced Visual Elements */}
      <div className="grid grid-cols-2 gap-4">
        {/* Testimonial 1 */}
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

        {/* Testimonial 2 */}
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
      </div>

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
      className="relative py-10 l:py-0 hero l:h-screen flex justify-center items-center bg-[url('/hero_mobile_2.jpg')] l:bg-[url('/hero_desktop_2.jpg')] bg-center l:bg-right bg-cover bg-no-repeat"
      id="hero"
    >
      <div className="container">
        <div className="h-full text-center z-10 text-black">
          <div className="content relative flex flex-col gap-10 l:gap-0 l:flex-row items-center justify-center">
            <Image
              className="hidden l:block absolute l:top-[-210px] l:right-[230px] l:rotate-[130deg] z-10"
              src="/hero_arrow.svg"
              alt="Logo Image"
              width={200}
              height={100}
              priority
            />
            <div className="hero-text text-center l:text-left">
              <h1 className="text-3xl m:text-5xl font-bold l:!leading-[60px]">
                De la pasiune la glorie: construim următoarea generație de
                <span className="relative text-orange-700 font-bold">&nbsp;campioni</span>
              </h1>
              <h2 className="text-2xl m:text-4xl mt-5 mb-10 l:!leading-[50px]">
                Susține viitorii campioni. <br className="hidden l:block" />
                Alimentează-le visul. <br className="hidden l:block" />
                Fii parte din victorie.
              </h2>
              <div className="buttons flex flex-col l:flex-row justify-center l:justify-start items-center gap-4">
                <Button
                  className="bg-primary hover:bg-orange-600 w-[290px] l:w-[200px] inline-flex items-center"
                  asChild
                >
                  <Link href="/#athletes">Susține un atlet</Link>
                </Button>
                <Button variant="outline" className="bg-transparent border-black w-[290px] inline-flex items-center">
                  <Tv2Icon className="mr-2" /> Vezi cum funcționează în 60 de secunde
                </Button>
              </div>
            </div>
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
