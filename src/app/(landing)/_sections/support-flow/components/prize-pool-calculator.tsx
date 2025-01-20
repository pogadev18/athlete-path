'use client'

import React, { useState, useEffect } from 'react'
import { Calculator } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'

export const PrizePoolCalculator = () => {
  const [investment, setInvestment] = useState(50)
  const [platformRevenue, setPlatformRevenue] = useState(10000)
  const [totalShares, setTotalShares] = useState(1000)
  const [results, setResults] = useState({
    shares: 0,
    monthlyReturn: 0,
    yearlyReturn: 0,
    returnPercentage: 0
  })

  useEffect(() => {
    const shares = Math.floor(investment / 10) // 1 share per 10€
    const prizePool = platformRevenue * 0.3 // 30% of revenue
    const valuePerShare = prizePool / totalShares
    const monthlyReturn = shares * valuePerShare
    const yearlyReturn = monthlyReturn * 12
    const returnPercentage = (monthlyReturn / investment) * 100

    setResults({
      shares,
      monthlyReturn,
      yearlyReturn,
      returnPercentage
    })
  }, [investment, platformRevenue, totalShares])

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mx-auto">
      <div className="flex items-center justify-center gap-3 mb-6">
        <div>
          <Calculator className="w-6 h-6 text-orange-700" />
        </div>
        <h3 className="text-2xl">Calculator Prize Pool</h3>
      </div>

      <div className="grid gap-6">
        {/* Investment Input */}
        <div className="space-y-2">
          <Label htmlFor="investment">Suma investită (€)</Label>
          <div className="flex gap-4">
            <Slider
              id="investment"
              min={10}
              max={1000}
              step={10}
              value={[investment]}
              onValueChange={([value]) => setInvestment(value)}
              className="flex-1"
            />
            <Input
              type="number"
              value={investment}
              onChange={(e) => setInvestment(Number(e.target.value))}
              className="w-20"
            />
          </div>
          <p className="text-gray-700">Echivalent cu {Math.floor(investment / 10)} Shares</p>
        </div>

        {/* Advanced Settings (collapsible) */}
        <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
          <p className="font-bold">Parametri platformă</p>

          <div className="space-y-2">
            <Label htmlFor="revenue">Venit lunar platformă (€)</Label>
            <div className="flex gap-4">
              <Slider
                id="revenue"
                min={5000}
                max={50000}
                step={100}
                value={[platformRevenue]}
                onValueChange={([value]) => setPlatformRevenue(value)}
                className="flex-1"
              />
              <Input
                type="number"
                value={platformRevenue}
                onChange={(e) => setPlatformRevenue(Number(e.target.value))}
                className="w-24"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="shares">Total Shares în platformă</Label>
            <div className="flex gap-4">
              <Slider
                id="shares"
                min={100}
                max={5000}
                step={100}
                value={[totalShares]}
                onValueChange={([value]) => setTotalShares(value)}
                className="flex-1"
              />
              <Input
                type="number"
                value={totalShares}
                onChange={(e) => setTotalShares(Number(e.target.value))}
                className="w-24"
              />
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="grid gap-4 p-4 bg-orange-50 rounded-lg">
          <p className="font-bold">Potențial de câștig estimat</p>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-700">Lunar</p>
              <p className="text-2xl font-bold text-orange-700">{results.monthlyReturn.toFixed(2)}€</p>
            </div>
            <div>
              <p className="text-sm text-gray-700">Anual</p>
              <p className="text-2xl font-bold text-orange-700">{results.yearlyReturn.toFixed(2)}€</p>
            </div>
            <div>
              <p className="text-sm text-gray-700">Randament lunar</p>
              <p className="text-2xl font-bold text-orange-700">{results.returnPercentage.toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-sm text-gray-700">Shares primite</p>
              <p className="text-2xl font-bold text-orange-700">{results.shares}</p>
            </div>
          </div>
        </div>

        <p className=" text-gray-700 text-center">
          *Valorile sunt estimative și pot varia în funcție de creșterea platformei și veniturile generate.
        </p>
      </div>
    </div>
  )
}
