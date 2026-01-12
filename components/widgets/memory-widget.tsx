"use client"

import { useState, useEffect, useCallback } from "react"
import { RotateCcw, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface MemoryWidgetProps {
  config: Record<string, unknown>
  onUpdateConfig: (config: Record<string, unknown>) => void
  showSettings: boolean
  onCloseSettings: () => void
}

interface Card {
  id: number
  emoji: string
  isFlipped: boolean
  isMatched: boolean
}

const emojis = ["🎮", "🎯", "🎪", "🎭", "🎨", "🎬", "🎤", "🎧"]

export function MemoryWidget({ config, onUpdateConfig, showSettings, onCloseSettings }: MemoryWidgetProps) {
  const [cards, setCards] = useState<Card[]>([])
  const [flippedCards, setFlippedCards] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  const [isLocked, setIsLocked] = useState(false)
  const [bestScore, setBestScore] = useState<number | null>(null)

  const initializeGame = useCallback(() => {
    const shuffledEmojis = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: false,
        isMatched: false,
      }))

    setCards(shuffledEmojis)
    setFlippedCards([])
    setMoves(0)
    setIsLocked(false)
  }, [])

  useEffect(() => {
    initializeGame()
    const saved = localStorage.getItem("memory_best_score")
    if (saved) setBestScore(Number.parseInt(saved))
  }, [initializeGame])

  const handleCardClick = (id: number) => {
    if (isLocked) return
    if (flippedCards.includes(id)) return
    if (cards[id].isMatched) return
    if (flippedCards.length >= 2) return

    const newFlipped = [...flippedCards, id]
    setFlippedCards(newFlipped)

    setCards((prev) => prev.map((card) => (card.id === id ? { ...card, isFlipped: true } : card)))

    if (newFlipped.length === 2) {
      setMoves((prev) => prev + 1)
      setIsLocked(true)

      const [first, second] = newFlipped
      if (cards[first].emoji === cards[second].emoji) {
        // Match found
        setCards((prev) =>
          prev.map((card) => (card.id === first || card.id === second ? { ...card, isMatched: true } : card)),
        )
        setFlippedCards([])
        setIsLocked(false)
      } else {
        // No match
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card) => (card.id === first || card.id === second ? { ...card, isFlipped: false } : card)),
          )
          setFlippedCards([])
          setIsLocked(false)
        }, 1000)
      }
    }
  }

  const isGameComplete = cards.length > 0 && cards.every((card) => card.isMatched)

  useEffect(() => {
    if (isGameComplete && moves > 0) {
      if (bestScore === null || moves < bestScore) {
        setBestScore(moves)
        localStorage.setItem("memory_best_score", moves.toString())
      }
    }
  }, [isGameComplete, moves, bestScore])

  if (showSettings) {
    return (
      <div className="text-center py-4 space-y-4">
        <p className="text-muted-foreground">Сбросить лучший результат?</p>
        <div className="flex gap-2 justify-center">
          <Button
            onClick={() => {
              localStorage.removeItem("memory_best_score")
              setBestScore(null)
              onCloseSettings()
            }}
          >
            Сбросить
          </Button>
          <Button variant="outline" onClick={onCloseSettings}>
            Отмена
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Статистика */}
      <div className="flex justify-between items-center">
        <div className="text-sm">
          <span className="text-muted-foreground">Ходы: </span>
          <span className="font-semibold">{moves}</span>
        </div>
        {bestScore !== null && (
          <div className="text-sm flex items-center gap-1">
            <Trophy className="h-4 w-4 text-yellow-500" />
            <span className="font-semibold">{bestScore}</span>
          </div>
        )}
      </div>

      {/* Игровое поле */}
      <div className="grid grid-cols-4 gap-2">
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => handleCardClick(card.id)}
            disabled={card.isFlipped || card.isMatched || isLocked}
            className={cn(
              "aspect-square rounded-lg text-2xl transition-all duration-300",
              "flex items-center justify-center",
              card.isFlipped || card.isMatched
                ? "bg-primary/10 border-2 border-primary"
                : "bg-muted border-2 border-border hover:border-primary cursor-pointer",
            )}
          >
            {card.isFlipped || card.isMatched ? card.emoji : "?"}
          </button>
        ))}
      </div>

      {/* Победа */}
      {isGameComplete && (
        <div className="text-center py-2">
          <p className="text-lg font-semibold text-green-500">🎉 Поздравляем!</p>
          <p className="text-sm text-muted-foreground">Вы нашли все пары за {moves} ходов</p>
        </div>
      )}

      {/* Кнопка сброса */}
      <div className="flex justify-center">
        <Button variant="outline" onClick={initializeGame}>
          <RotateCcw className="h-4 w-4 mr-2" />
          Новая игра
        </Button>
      </div>
    </div>
  )
}
