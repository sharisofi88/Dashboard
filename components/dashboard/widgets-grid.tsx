"use client"

import type React from "react"

import { useState, useCallback } from "react"
import type { WidgetConfig } from "@/types/widgets"
import { WidgetWrapper } from "./widget-wrapper"

interface WidgetsGridProps {
  widgets: WidgetConfig[]
  onRemove: (id: string) => void
  onUpdateConfig: (id: string, config: Record<string, unknown>) => void
  onReorder: (widgets: WidgetConfig[]) => void
}

export function WidgetsGrid({ widgets, onRemove, onUpdateConfig, onReorder }: WidgetsGridProps) {
  const [draggedId, setDraggedId] = useState<string | null>(null)

  const handleDragStart = useCallback((id: string) => {
    setDraggedId(id)
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
  }, [])

  const handleDrop = useCallback(
    (targetId: string) => {
      if (!draggedId || draggedId === targetId) {
        setDraggedId(null)
        return
      }

      const draggedIndex = widgets.findIndex((w) => w.id === draggedId)
      const targetIndex = widgets.findIndex((w) => w.id === targetId)

      if (draggedIndex === -1 || targetIndex === -1) {
        setDraggedId(null)
        return
      }

      const newWidgets = [...widgets]
      const [draggedWidget] = newWidgets.splice(draggedIndex, 1)
      newWidgets.splice(targetIndex, 0, draggedWidget)

      onReorder(newWidgets)
      setDraggedId(null)
    },
    [draggedId, widgets, onReorder],
  )

  const handleDragEnd = useCallback(() => {
    setDraggedId(null)
  }, [])

  if (widgets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-muted-foreground">
        <div className="text-6xl mb-4">📊</div>
        <h2 className="text-xl font-semibold mb-2">Нет виджетов</h2>
        <p>Нажмите "Добавить виджет" чтобы начать</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      {widgets.map((widget) => (
        <WidgetWrapper
          key={widget.id}
          widget={widget}
          onRemove={() => onRemove(widget.id)}
          onUpdateConfig={(config) => onUpdateConfig(widget.id, config)}
          isDragging={draggedId === widget.id}
          onDragStart={() => handleDragStart(widget.id)}
          onDragOver={handleDragOver}
          onDrop={() => handleDrop(widget.id)}
          onDragEnd={handleDragEnd}
        />
      ))}
    </div>
  )
}
