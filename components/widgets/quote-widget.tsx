"use client"

import { useState, useEffect } from "react"
import { QuoteIcon, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

interface QuoteWidgetProps {
  config: Record<string, unknown>
  onUpdateConfig: (config: Record<string, unknown>) => void
  showSettings: boolean
  onCloseSettings: () => void
}

interface QuoteData {
  content: string
  author: string
}

const quotes: QuoteData[] = [
  { content: "Лучший способ начать делать — перестать говорить и начать делать.", author: "Уолт Дисней" },
  {
    content: "Успех — это способность переходить от одной неудачи к другой без потери энтузиазма.",
    author: "Уинстон Черчилль",
  },
  { content: "Единственный способ сделать великую работу — любить то, что ты делаешь.", author: "Стив Джобс" },
  { content: "Не ошибается тот, кто ничего не делает.", author: "Теодор Рузвельт" },
  { content: "Сложнее всего начать действовать, все остальное зависит только от упорства.", author: "Амелия Эрхарт" },
  { content: "Жизнь - это то, что случается с нами, пока мы строим другие планы.", author: "Джон Леннон" },
  { content: "Будь собой; все остальные роли уже заняты.", author: "Оскар Уайльд" },
  { content: "В середине любой трудности лежит возможность.", author: "Альберт Эйнштейн" },
  { content: "Стремитесь не к успеху, а к ценностям, которые он дает.", author: "Альберт Эйнштейн" },
  { content: "Единственное, чего следует бояться — это самого страха.", author: "Франклин Рузвельт" },
]

export function QuoteWidget({ config, onUpdateConfig, showSettings, onCloseSettings }: QuoteWidgetProps) {
  const [quote, setQuote] = useState<QuoteData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchQuote()
  }, [])

  const fetchQuote = async () => {
    setLoading(true)

    try {
      const proxyUrl = "https://corsproxy.io/?"
      const apiUrl = "https://api.quotable.io/random"

      const response = await fetch(proxyUrl + encodeURIComponent(apiUrl), {
        signal: AbortSignal.timeout(5000),
      })
      const data = await response.json()

      setQuote({
        content: data.content,
        author: data.author,
      })
    } catch {
      // Используем локальные цитаты
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)]
      setQuote(randomQuote)
    } finally {
      setLoading(false)
    }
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

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-transparent"></div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <QuoteIcon className="absolute -top-2 -left-2 h-8 w-8 text-primary/20" />
        <p className="text-lg italic leading-relaxed pl-6">{quote?.content}</p>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-right text-muted-foreground font-medium">— {quote?.author}</p>
        <Button variant="outline" size="sm" onClick={fetchQuote}>
          <RefreshCw className="h-4 w-4 mr-2" />
          Следующая
        </Button>
      </div>
    </div>
  )
}
