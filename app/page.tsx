"use client"

import { useState, useEffect, useCallback } from "react"
import { DashboardHeader } from "@/components/dashboard/header"
import { WidgetsGrid } from "@/components/dashboard/widgets-grid"
import { AddWidgetModal } from "@/components/dashboard/add-widget-modal"
import type { WidgetConfig, WidgetType } from "@/types/widgets"

const defaultWidgets: WidgetConfig[] = [
  { type: "weather", id: "weather_default", config: { city: "Москва" } },
  { type: "currency", id: "currency_default", config: { currencies: ["USD", "EUR"] } },
  { type: "quote", id: "quote_default", config: {} },
  { type: "notes", id: "notes_default", config: {} },
]

export default function DashboardPage() {
  const [widgets, setWidgets] = useState<WidgetConfig[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  // Загрузка конфигурации из localStorage
  useEffect(() => {
    const savedConfig = localStorage.getItem("dashboardConfig")
    if (savedConfig) {
      try {
        const config = JSON.parse(savedConfig)
        setWidgets(config.widgets || defaultWidgets)
      } catch {
        setWidgets(defaultWidgets)
      }
    } else {
      setWidgets(defaultWidgets)
    }
    setIsLoaded(true)
  }, [])

  // Сохранение конфигурации
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("dashboardConfig", JSON.stringify({ widgets }))
    }
  }, [widgets, isLoaded])

  const addWidget = useCallback((type: WidgetType) => {
    const newWidget: WidgetConfig = {
      type,
      id: `${type}_${Date.now()}`,
      config: getDefaultConfig(type),
    }
    setWidgets((prev) => [...prev, newWidget])
    setIsModalOpen(false)
  }, [])

  const removeWidget = useCallback((id: string) => {
    setWidgets((prev) => prev.filter((w) => w.id !== id))
  }, [])

  const updateWidgetConfig = useCallback((id: string, config: Record<string, unknown>) => {
    setWidgets((prev) => prev.map((w) => (w.id === id ? { ...w, config: { ...w.config, ...config } } : w)))
  }, [])

  const reorderWidgets = useCallback((newWidgets: WidgetConfig[]) => {
    setWidgets(newWidgets)
  }, [])

  const exportConfig = useCallback(() => {
    const config = { widgets }
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "dashboard-config.json"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }, [widgets])

  const importConfig = useCallback((file: File) => {
    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const config = JSON.parse(event.target?.result as string)
        setWidgets(config.widgets || [])
      } catch (error) {
        console.error("Ошибка импорта:", error)
      }
    }
    reader.readAsText(file)
  }, [])

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader
        onAddWidget={() => setIsModalOpen(true)}
        onExport={exportConfig}
        onImport={importConfig}
        onQuickAdd={addWidget}
      />

      <main className="p-4 md:p-6">
        <WidgetsGrid
          widgets={widgets}
          onRemove={removeWidget}
          onUpdateConfig={updateWidgetConfig}
          onReorder={reorderWidgets}
        />
      </main>

      <AddWidgetModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onAdd={addWidget} />
    </div>
  )
}

function getDefaultConfig(type: WidgetType): Record<string, unknown> {
  switch (type) {
    case "weather":
      return { city: "Москва" }
    case "currency":
      return { currencies: ["USD", "EUR", "GBP"] }
    case "timer":
      return { workTime: 25, breakTime: 5 }
    default:
      return {}
  }
}
