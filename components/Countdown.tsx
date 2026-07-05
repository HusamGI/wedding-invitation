'use client'

import { useEffect, useState } from 'react'
import { toArabicNumerals } from '@/lib/config'

interface CountdownProps {
  targetDate: Date
}

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
  expired: boolean
}

function getTimeLeft(target: Date): TimeLeft {
  const diff = target.getTime() - Date.now()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true }
  return {
    days:    Math.floor(diff / 864e5),
    hours:   Math.floor((diff % 864e5) / 36e5),
    minutes: Math.floor((diff % 36e5) / 6e4),
    seconds: Math.floor((diff % 6e4) / 1e3),
    expired: false,
  }
}

export default function Countdown({ targetDate }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft(targetDate))

  useEffect(() => {
    const tick = () => setTimeLeft(getTimeLeft(targetDate))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [targetDate])

  if (timeLeft.expired) {
    return (
      <p className="font-display text-[1.1rem] text-gold mb-10">
        مبارك عليكم 🌸
      </p>
    )
  }

  const units: [number, string][] = [
    [timeLeft.days,    'يوم'],
    [timeLeft.hours,   'ساعة'],
    [timeLeft.minutes, 'دقيقة'],
    [timeLeft.seconds, 'ثانية'],
  ]

  return (
    <div className="flex gap-[0.65rem] justify-center flex-wrap mb-10">
      {units.map(([value, label]) => (
        <div key={label} className="c-box">
          <span className="c-num">{toArabicNumerals(value)}</span>
          <span className="c-lbl">{label}</span>
        </div>
      ))}
    </div>
  )
}
