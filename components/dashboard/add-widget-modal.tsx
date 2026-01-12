"use client"

import type React from "react"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { availableWidgets, type WidgetType } from "@/types/widgets"
import { Sun, Banknote, Quote, Timer, StickyNote, Clock, Calculator, CheckSquare, Gamepad2, Brain } from "lucide-react"

interface AddWidgetModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: (type: WidgetType) => void
}

const iconMap: Record<string, React.ReactNode> = {
  sun: <Sun className="h-6 w-6" />,
  banknote: <Banknote className="h-6 w-6" />,
  quote: <Quote className="h-6 w-6" />,
  timer: <Timer className="h-6 w-6" />,
  "sticky-note": <StickyNote className="h-6 w-6" />,
  clock: <Clock className="h-6 w-6" />,
  calculator: <Calculator className="h-6 w-6" />,
  "check-square": <CheckSquare className="h-6 w-6" />,
  "gamepad-2": <Gamepad2 className="h-6 w-6" />,
  brain: <Brain className="h-6 w-6" />,
}

export function AddWidgetModal({ isOpen, onClose, onAdd }: AddWidgetModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Добавить виджет</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          {availableWidgets.map((widget) => (
            <button
              key={widget.type}
              onClick={() => onAdd(widget.type)}
              className="flex items-start gap-4 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors text-left"
            >
              <div className="p-3 rounded-full bg-primary/10 text-primary">{iconMap[widget.icon]}</div>
              <div className="flex-1">
                <h4 className="font-semibold">{widget.name}</h4>
                <p className="text-sm text-muted-foreground">{widget.description}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="flex justify-end mt-4">
          <Button variant="outline" onClick={onClose}>
            Отмена
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
