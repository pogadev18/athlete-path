'use client'

import React, { useEffect, useState } from 'react'
import { Users, TrendingUp, Target, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import type { PlatformStats } from '@/app/(landing)/_actions/get-platform-stats'

interface HeroImpactStatsProps {
  initialStats: PlatformStats
}

export const HeroImpactStats: React.FC<HeroImpactStatsProps> = ({ initialStats }) => {
  const [stats, setStats] = useState(initialStats)
  const [isAnimating, setIsAnimating] = useState(false)

  // Animate numbers on mount
  useEffect(() => {
    setIsAnimating(true)
    const timer = setTimeout(() => setIsAnimating(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  // Format number with animation
  const AnimatedNumber = ({ value, suffix = '' }: { value: number; suffix?: string }) => {
    const [displayValue, setDisplayValue] = useState(0)

    useEffect(() => {
      if (!isAnimating) {
        setDisplayValue(value)
        return
      }

      const duration = 1500 // Animation duration in ms
      const steps = 60
      const increment = value / steps
      let current = 0

      const timer = setInterval(() => {
        current += increment
        if (current >= value) {
          setDisplayValue(value)
          clearInterval(timer)
        } else {
          setDisplayValue(Math.floor(current))
        }
      }, duration / steps)

      return () => clearInterval(timer)
    }, [value])

    return (
      <span className="font-bold text-2xl m:text-3xl text-black">
        {displayValue.toLocaleString('ro-RO')}
        {suffix}
      </span>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 m:p-8 border-2 border-orange-100">
      {/* Header */}
      <div className="text-center mb-6">
        <h3 className="mb-2">Impact în timp real</h3>
        <p>Împreună construim viitorul sportului românesc</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {/* Athletes */}
        <div className="text-center p-4 bg-orange-50 rounded-lg">
          <div className="flex justify-center mb-2">
            <Users className="w-8 h-8 text-primaryOrange" />
          </div>
          <AnimatedNumber value={stats.totalAthletes} />
          <p className="text-sm  mt-1">Atleți activi</p>
        </div>

        {/* Funds Raised */}
        <div className="text-center p-4 bg-orange-50 rounded-lg">
          <div className="flex justify-center mb-2">
            <TrendingUp className="w-8 h-8 text-primaryOrange" />
          </div>
          <AnimatedNumber value={stats.totalFundsRaisedEur} suffix="€" />
          <p className="text-sm  mt-1">Fonduri strânse</p>
        </div>

        {/* Active Campaigns */}
        <div className="text-center p-4 bg-orange-50 rounded-lg">
          <div className="flex justify-center mb-2">
            <Target className="w-8 h-8 text-primaryOrange" />
          </div>
          <AnimatedNumber value={stats.activeCampaigns} />
          <p className="text-sm  mt-1">Campanii active</p>
        </div>

        {/* Supporters */}
        <div className="text-center p-4 bg-orange-50 rounded-lg">
          <div className="flex justify-center mb-2">
            <Heart className="w-8 h-8 text-primaryOrange" />
          </div>
          <AnimatedNumber value={stats.totalSupporters} />
          <p className="text-sm  mt-1">Susținători</p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="border-t pt-6">
        <p className="text-center mb-4">
          Alătură-te celor <span className="font-bold text-primaryOrange">{stats.totalSupporters}</span> susținători
          care fac diferența
        </p>
        <Button className="w-full bg-primaryOrange hover:bg-orange-700" size="lg" asChild>
          <Link href="/athletes?active_campaign=true">Vezi atleții noștri</Link>
        </Button>
      </div>

      {/* Trust Badge */}
      <div className="mt-4 pt-4 border-t border-orange-100">
        <div className="flex flex-col items-center justify-center gap-2 text-xs">
          <span>Plăți securizate prin Stripe.</span>
          <span>80% direct către atlet.</span>
        </div>
      </div>
    </div>
  )
}
