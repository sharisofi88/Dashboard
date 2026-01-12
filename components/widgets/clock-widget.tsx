"use client"

import { useState, useEffect } from "react"
import { CalendarIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ClockWidgetProps {
  config: Record<string, unknown>
  onUpdateConfig: (config: Record<string, unknown>) => void
  showSettings: boolean
  onCloseSettings: () => void
}

export function ClockWidget({ config, onUpdateConfig, showSettings, onCloseSettings }: ClockWidgetProps) {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("ru-RU", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  if (showSettings) {
    return (
      <div className="text-center py-4">
        <p className="text-muted-foreground mb-4">Настройки для этого виджета не доступны</p>
        <Button variant="outline" onClick={onCloseSettings}>
          Закрыть
        </Button>
      </div>
    )
  }

  return (
    <div className="text-center space-y-4">
      <div className="text-5xl font-mono font-bold text-primary">{formatTime(time)}</div>

      <div className="flex items-center justify-center gap-2 text-muted-foreground">
        <CalendarIcon className="h-5 w-5" />
        <span className="capitalize">{formatDate(time)}</span>
      </div>

      <div className="grid grid-cols-3 gap-4 pt-4 border-t">
        <div className="text-center">
          <div className="text-2xl font-bold">{time.getDate()}</div>
          <div className="text-sm text-muted-foreground">День</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold">{time.getMonth() + 1}</div>
          <div className="text-sm text-muted-foreground">Месяц</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold">{time.getFullYear()}</div>
          <div className="text-sm text-muted-foreground">Год</div>
        </div>
      </div>
    </div>
  )
}
