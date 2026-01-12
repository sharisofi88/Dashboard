"use client"

import type React from "react"

import { useState } from "react"
import { Settings, RefreshCw, X, GripVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { WidgetConfig } from "@/types/widgets"
import { WeatherWidget } from "@/components/widgets/weather-widget"
import { CurrencyWidget } from "@/components/widgets/currency-widget"
import { QuoteWidget } from "@/components/widgets/quote-widget"
import { TimerWidget } from "@/components/widgets/timer-widget"
import { NotesWidget } from "@/components/widgets/notes-widget"
import { ClockWidget } from "@/components/widgets/clock-widget"
import { CalculatorWidget } from "@/components/widgets/calculator-widget"
import { TodoWidget } from "@/components/widgets/todo-widget"
import { TicTacToeWidget } from "@/components/widgets/tictactoe-widget"
import { MemoryWidget } from "@/components/widgets/memory-widget"
import { cn } from "@/lib/utils"

interface WidgetWrapperProps {
  widget: WidgetConfig
  onRemove: () => void
  onUpdateConfig: (config: Record<string, unknown>) => void
  isDragging: boolean
  onDragStart: () => void
  onDragOver: (e: React.DragEvent) => void
  onDrop: () => void
  onDragEnd: () => void
}

const widgetTitles: Record<string, string> = {
  weather: "Погода",
  currency: "Курсы валют",
  quote: "Цитата дня",
  timer: "Таймер Pomodoro",
  notes: "Заметки",
  clock: "Часы",
  calculator: "Калькулятор",
  todo: "Задачи",
  tictactoe: "Крестики-нолики",
  memory: "Память",
}

export function WidgetWrapper({
  widget,
  onRemove,
  onUpdateConfig,
  isDragging,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
}: WidgetWrapperProps) {
  const [refreshKey, setRefreshKey] = useState(0)
  const [showSettings, setShowSettings] = useState(false)

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1)
  }

  const renderWidget = () => {
    const props = {
      config: widget.config,
      onUpdateConfig,
      showSettings,
      onCloseSettings: () => setShowSettings(false),
    }

    switch (widget.type) {
      case "weather":
        return <WeatherWidget key={refreshKey} {...props} />
      case "currency":
        return <CurrencyWidget key={refreshKey} {...props} />
      case "quote":
        return <QuoteWidget key={refreshKey} {...props} />
      case "timer":
        return <TimerWidget key={refreshKey} {...props} />
      case "notes":
        return <NotesWidget key={refreshKey} {...props} widgetId={widget.id} />
      case "clock":
        return <ClockWidget key={refreshKey} {...props} />
      case "calculator":
        return <CalculatorWidget key={refreshKey} {...props} />
      case "todo":
        return <TodoWidget key={refreshKey} {...props} widgetId={widget.id} />
      case "tictactoe":
        return <TicTacToeWidget key={refreshKey} {...props} />
      case "memory":
        return <MemoryWidget key={refreshKey} {...props} />
      default:
        return <div>Неизвестный тип виджета</div>
    }
  }

  return (
    <Card
      className={cn(
        "transition-all duration-300 hover:shadow-lg cursor-grab active:cursor-grabbing",
        isDragging && "opacity-50 rotate-2 scale-105",
      )}
      draggable
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-muted/50">
        <div className="flex items-center gap-2">
          <GripVertical className="h-4 w-4 text-muted-foreground" />
          <CardTitle className="text-base font-semibold">{widgetTitles[widget.type]}</CardTitle>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setShowSettings(!showSettings)}>
            <Settings className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleRefresh}>
            <RefreshCw className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={onRemove}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-4">{renderWidget()}</CardContent>
    </Card>
  )
}
