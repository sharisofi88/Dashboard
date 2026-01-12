"use client"

import type React from "react"

import { useRef, useState } from "react"
import {
  Plus,
  Download,
  Upload,
  Baseline as ChartLine,
  Sun,
  Banknote,
  Quote,
  Timer,
  StickyNote,
  Clock,
  Calculator,
  CheckSquare,
  Gamepad2,
  Brain,
  ChevronDown,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import type { WidgetType } from "@/types/widgets"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"

interface DashboardHeaderProps {
  onAddWidget: () => void
  onExport: () => void
  onImport: (file: File) => void
  onQuickAdd: (type: WidgetType) => void
}

const quickWidgets: { type: WidgetType; name: string; icon: React.ReactNode }[] = [
  { type: "weather", name: "Погода", icon: <Sun className="h-4 w-4" /> },
  { type: "currency", name: "Курсы валют", icon: <Banknote className="h-4 w-4" /> },
  { type: "quote", name: "Цитата", icon: <Quote className="h-4 w-4" /> },
  { type: "timer", name: "Таймер", icon: <Timer className="h-4 w-4" /> },
  { type: "notes", name: "Заметки", icon: <StickyNote className="h-4 w-4" /> },
  { type: "clock", name: "Часы", icon: <Clock className="h-4 w-4" /> },
  { type: "calculator", name: "Калькулятор", icon: <Calculator className="h-4 w-4" /> },
  { type: "todo", name: "Задачи", icon: <CheckSquare className="h-4 w-4" /> },
  { type: "tictactoe", name: "Крестики-нолики", icon: <Gamepad2 className="h-4 w-4" /> },
  { type: "memory", name: "Память", icon: <Brain className="h-4 w-4" /> },
]

export function DashboardHeader({ onAddWidget, onExport, onImport, onQuickAdd }: DashboardHeaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const handleImportClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onImport(file)
      e.target.value = ""
    }
  }

  return (
    <header className="bg-gradient-to-r from-primary to-violet-700 text-white p-4 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4">
        <h1 className="text-xl md:text-2xl font-bold flex items-center gap-2">
          <ChartLine className="h-6 w-6" />
          Умный дашборд
        </h1>

        <div className="flex flex-wrap items-center gap-2">
          {/* Быстрое добавление виджетов - Dropdown */}
          <DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="sm" className="bg-white/20 hover:bg-white/30 border-white/30">
                <Plus className="h-4 w-4 mr-1" />
                Добавить виджет
                <ChevronDown className="h-4 w-4 ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Информация</DropdownMenuLabel>
              {quickWidgets.slice(0, 5).map((widget) => (
                <DropdownMenuItem
                  key={widget.type}
                  onClick={() => {
                    onQuickAdd(widget.type)
                    setIsDropdownOpen(false)
                  }}
                  className="cursor-pointer"
                >
                  {widget.icon}
                  <span className="ml-2">{widget.name}</span>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Утилиты</DropdownMenuLabel>
              {quickWidgets.slice(5, 8).map((widget) => (
                <DropdownMenuItem
                  key={widget.type}
                  onClick={() => {
                    onQuickAdd(widget.type)
                    setIsDropdownOpen(false)
                  }}
                  className="cursor-pointer"
                >
                  {widget.icon}
                  <span className="ml-2">{widget.name}</span>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Игры</DropdownMenuLabel>
              {quickWidgets.slice(8).map((widget) => (
                <DropdownMenuItem
                  key={widget.type}
                  onClick={() => {
                    onQuickAdd(widget.type)
                    setIsDropdownOpen(false)
                  }}
                  className="cursor-pointer"
                >
                  {widget.icon}
                  <span className="ml-2">{widget.name}</span>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={onAddWidget} className="cursor-pointer">
                <Plus className="h-4 w-4" />
                <span className="ml-2">Все виджеты...</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Экспорт/Импорт */}
          <Button
            variant="secondary"
            size="icon"
            onClick={onExport}
            title="Экспорт конфигурации"
            className="bg-white/20 hover:bg-white/30 border-white/30"
          >
            <Download className="h-4 w-4" />
          </Button>

          <Button
            variant="secondary"
            size="icon"
            onClick={handleImportClick}
            title="Импорт конфигурации"
            className="bg-white/20 hover:bg-white/30 border-white/30"
          >
            <Upload className="h-4 w-4" />
          </Button>

          <input ref={fileInputRef} type="file" accept=".json" onChange={handleFileChange} className="hidden" />
        </div>
      </div>
    </header>
  )
}
