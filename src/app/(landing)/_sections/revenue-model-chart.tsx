'use client'

import { Percent } from 'lucide-react'

import React, { useState, useMemo } from 'react'
import { Bar, BarChart, CartesianGrid, XAxis, LabelList, YAxis } from 'recharts'
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ChartData {
  id: string
  data: Array<{ stakeholder: string; data: number }>
}

const DATA_IDS = {
  athleteAffiliated: 'athlete-affiliated',
  standAloneAthlete: 'standalone-athlete'
} as const

const CHART_DATA: Record<(typeof DATA_IDS)[keyof typeof DATA_IDS], ChartData> = {
  [DATA_IDS.athleteAffiliated]: {
    id: DATA_IDS.athleteAffiliated,
    data: [
      { stakeholder: 'Sportiv', data: 75 },
      { stakeholder: 'Susținători', data: 5 },
      { stakeholder: 'Club', data: 8 },
      { stakeholder: 'Platformă', data: 12 }
    ]
  },
  [DATA_IDS.standAloneAthlete]: {
    id: DATA_IDS.standAloneAthlete,
    data: [
      { stakeholder: 'Sportiv', data: 75 },
      { stakeholder: 'Susținători', data: 5 },
      { stakeholder: 'Platformă', data: 20 }
    ]
  }
}

const CHART_CONFIG: ChartConfig = {
  data: {
    label: 'Procent',
    color: '#d3600d',
    icon: Percent
  }
}

export const RevenueModelChart: React.FC = () => {
  // @ts-ignore
  const [activeChartId, setActiveChartId] = useState<keyof typeof DATA_IDS>(DATA_IDS.athleteAffiliated)

  // @ts-ignore
  const chartData = useMemo(() => CHART_DATA[activeChartId], [activeChartId])

  const renderButton = (id: keyof typeof DATA_IDS, label: string) => (
    <Button
      variant="outline"
      className={cn('hover:bg-primary hover:text-white', {
        'bg-primary text-white': activeChartId === id
      })}
      onClick={() => setActiveChartId(id)}
    >
      {label}
    </Button>
  )

  return (
    <div className="mt-20">
      <div className="flex flex-col m:flex-row justify-center gap-4 w-[230px] m-auto">
        {/* @ts-ignore */}
        {renderButton(DATA_IDS.athleteAffiliated, 'Sportiv afiliat')}
        {/* @ts-ignore */}

        {renderButton(DATA_IDS.standAloneAthlete, 'Sportiv independent')}
      </div>
      <ChartContainer config={CHART_CONFIG} className="min-h-[200px] w-full mt-10">
        <BarChart accessibilityLayer data={chartData.data}>
          <CartesianGrid vertical={false} />
          <YAxis label="%" tickCount={6} type="number" domain={[0, 'dataMax + 20']} />
          <XAxis dataKey="stakeholder" tickLine={false} tickMargin={10} axisLine={false} />
          <ChartTooltip content={<ChartTooltipContent />} />
          {/* <Bar dataKey="data" fill="var(--color-data)" radius={4} /> */}
          <Bar dataKey="data" fill="var(--color-data)" radius={2}>
            <LabelList position="top" offset={12} className="fill-foreground" fontSize={13} />
          </Bar>
        </BarChart>
      </ChartContainer>
    </div>
  )
}
