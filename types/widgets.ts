export type WidgetType =
  | "weather"
  | "currency"
  | "quote"
  | "timer"
  | "notes"
  | "clock"
  | "calculator"
  | "todo"
  | "tictactoe"
  | "memory"

export interface WidgetConfig {
  type: WidgetType
  id: string
  config: Record<string, unknown>
}

export interface WidgetInfo {
  type: WidgetType
  name: string
  description: string
  icon: string
}

export const availableWidgets: WidgetInfo[] = [
  { type: "weather", name: "Погода", description: "Текущая погода и прогноз", icon: "sun" },
  { type: "currency", name: "Курсы валют", description: "Актуальные курсы валют", icon: "banknote" },
  { type: "quote", name: "Цитата дня", description: "Случайные цитаты и факты", icon: "quote" },
  { type: "timer", name: "Таймер Pomodoro", description: "Таймер для продуктивной работы", icon: "timer" },
  { type: "notes", name: "Заметки", description: "Создавайте и управляйте заметками", icon: "sticky-note" },
  { type: "clock", name: "Часы", description: "Текущее время и дата", icon: "clock" },
  { type: "calculator", name: "Калькулятор", description: "Простой калькулятор", icon: "calculator" },
  { type: "todo", name: "Задачи", description: "Список дел с прогрессом", icon: "check-square" },
  { type: "tictactoe", name: "Крестики-нолики", description: "Классическая игра", icon: "gamepad-2" },
  { type: "memory", name: "Память", description: "Найди пары карточек", icon: "brain" },
]
