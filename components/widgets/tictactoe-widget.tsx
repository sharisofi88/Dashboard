"use client"

import { useState, useCallback } from "react"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface TicTacToeWidgetProps {
  config: Record<string, unknown>
  onUpdateConfig: (config: Record<string, unknown>) => void
  showSettings: boolean
  onCloseSettings: () => void
}

type Player = "X" | "O" | null

export function TicTacToeWidget({ config, onUpdateConfig, showSettings, onCloseSettings }: TicTacToeWidgetProps) {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null))
  const [isXNext, setIsXNext] = useState(true)
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 })

  const calculateWinner = useCallback((squares: Player[]): Player => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ]

    for (const [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a]
      }
    }

    return null
  }, [])

  const winner = calculateWinner(board)
  const isDraw = !winner && board.every((cell) => cell !== null)

  const handleClick = (index: number) => {
    if (board[index] || winner) return

    const newBoard = [...board]
    newBoard[index] = isXNext ? "X" : "O"
    setBoard(newBoard)
    setIsXNext(!isXNext)

    const newWinner = calculateWinner(newBoard)
    if (newWinner) {
      setScores((prev) => ({ ...prev, [newWinner]: prev[newWinner] + 1 }))
    } else if (newBoard.every((cell) => cell !== null)) {
      setScores((prev) => ({ ...prev, draws: prev.draws + 1 }))
    }
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setIsXNext(true)
  }

  const resetScores = () => {
    setScores({ X: 0, O: 0, draws: 0 })
    resetGame()
  }

  if (showSettings) {
    return (
      <div className="text-center py-4 space-y-4">
        <p className="text-muted-foreground">Сбросить счёт?</p>
        <div className="flex gap-2 justify-center">
          <Button onClick={resetScores}>Сбросить</Button>
          <Button variant="outline" onClick={onCloseSettings}>
            Отмена
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Счёт */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="p-2 bg-blue-500/10 rounded-lg">
          <div className="text-2xl font-bold text-blue-500">X</div>
          <div className="text-lg font-semibold">{scores.X}</div>
        </div>
        <div className="p-2 bg-muted rounded-lg">
          <div className="text-sm text-muted-foreground">Ничья</div>
          <div className="text-lg font-semibold">{scores.draws}</div>
        </div>
        <div className="p-2 bg-red-500/10 rounded-lg">
          <div className="text-2xl font-bold text-red-500">O</div>
          <div className="text-lg font-semibold">{scores.O}</div>
        </div>
      </div>

      {/* Статус */}
      <div className="text-center font-semibold">
        {winner ? (
          <span className={winner === "X" ? "text-blue-500" : "text-red-500"}>Победил {winner}!</span>
        ) : isDraw ? (
          <span className="text-muted-foreground">Ничья!</span>
        ) : (
          <span>
            Ходит: <span className={isXNext ? "text-blue-500" : "text-red-500"}>{isXNext ? "X" : "O"}</span>
          </span>
        )}
      </div>

      {/* Поле */}
      <div className="grid grid-cols-3 gap-2 aspect-square max-w-[240px] mx-auto">
        {board.map((cell, index) => (
          <button
            key={index}
            onClick={() => handleClick(index)}
            disabled={!!cell || !!winner}
            className={cn(
              "aspect-square rounded-lg text-3xl font-bold transition-all",
              "border-2 border-border hover:border-primary",
              "flex items-center justify-center",
              cell === "X" && "text-blue-500 bg-blue-500/5",
              cell === "O" && "text-red-500 bg-red-500/5",
              !cell && !winner && "hover:bg-muted cursor-pointer",
            )}
          >
            {cell}
          </button>
        ))}
      </div>

      {/* Кнопка сброса */}
      <div className="flex justify-center">
        <Button variant="outline" onClick={resetGame}>
          <RotateCcw className="h-4 w-4 mr-2" />
          Новая игра
        </Button>
      </div>
    </div>
  )
}
