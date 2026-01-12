"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface CalculatorWidgetProps {
  config: Record<string, unknown>
  onUpdateConfig: (config: Record<string, unknown>) => void
  showSettings: boolean
  onCloseSettings: () => void
}

export function CalculatorWidget({ config, onUpdateConfig, showSettings, onCloseSettings }: CalculatorWidgetProps) {
  const [display, setDisplay] = useState("0")
  const [previousValue, setPreviousValue] = useState<number | null>(null)
  const [operation, setOperation] = useState<string | null>(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)

  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit)
      setWaitingForOperand(false)
    } else {
      setDisplay(display === "0" ? digit : display + digit)
    }
  }

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay("0.")
      setWaitingForOperand(false)
      return
    }

    if (!display.includes(".")) {
      setDisplay(display + ".")
    }
  }

  const clear = () => {
    setDisplay("0")
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(false)
  }

  const performOperation = (nextOperation: string) => {
    const inputValue = Number.parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(inputValue)
    } else if (operation) {
      const currentValue = previousValue
      let newValue = 0

      switch (operation) {
        case "+":
          newValue = currentValue + inputValue
          break
        case "-":
          newValue = currentValue - inputValue
          break
        case "×":
          newValue = currentValue * inputValue
          break
        case "÷":
          newValue = currentValue / inputValue
          break
        default:
          newValue = inputValue
      }

      setDisplay(String(newValue))
      setPreviousValue(newValue)
    }

    setWaitingForOperand(true)
    setOperation(nextOperation)
  }

  const calculate = () => {
    if (operation === null || previousValue === null) return

    const inputValue = Number.parseFloat(display)
    let newValue = 0

    switch (operation) {
      case "+":
        newValue = previousValue + inputValue
        break
      case "-":
        newValue = previousValue - inputValue
        break
      case "×":
        newValue = previousValue * inputValue
        break
      case "÷":
        newValue = previousValue / inputValue
        break
    }

    setDisplay(String(newValue))
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(true)
  }

  const toggleSign = () => {
    setDisplay(String(Number.parseFloat(display) * -1))
  }

  const inputPercent = () => {
    setDisplay(String(Number.parseFloat(display) / 100))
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

  const buttonClass = "h-12 text-lg font-semibold"

  return (
    <div className="space-y-2">
      <div className="bg-muted p-4 rounded-lg text-right">
        <div className="text-3xl font-mono truncate">{display}</div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        <Button variant="secondary" className={buttonClass} onClick={clear}>
          C
        </Button>
        <Button variant="secondary" className={buttonClass} onClick={toggleSign}>
          ±
        </Button>
        <Button variant="secondary" className={buttonClass} onClick={inputPercent}>
          %
        </Button>
        <Button
          variant="default"
          className={cn(buttonClass, "bg-orange-500 hover:bg-orange-600")}
          onClick={() => performOperation("÷")}
        >
          ÷
        </Button>

        {["7", "8", "9"].map((digit) => (
          <Button key={digit} variant="outline" className={buttonClass} onClick={() => inputDigit(digit)}>
            {digit}
          </Button>
        ))}
        <Button
          variant="default"
          className={cn(buttonClass, "bg-orange-500 hover:bg-orange-600")}
          onClick={() => performOperation("×")}
        >
          ×
        </Button>

        {["4", "5", "6"].map((digit) => (
          <Button key={digit} variant="outline" className={buttonClass} onClick={() => inputDigit(digit)}>
            {digit}
          </Button>
        ))}
        <Button
          variant="default"
          className={cn(buttonClass, "bg-orange-500 hover:bg-orange-600")}
          onClick={() => performOperation("-")}
        >
          −
        </Button>

        {["1", "2", "3"].map((digit) => (
          <Button key={digit} variant="outline" className={buttonClass} onClick={() => inputDigit(digit)}>
            {digit}
          </Button>
        ))}
        <Button
          variant="default"
          className={cn(buttonClass, "bg-orange-500 hover:bg-orange-600")}
          onClick={() => performOperation("+")}
        >
          +
        </Button>

        <Button variant="outline" className={cn(buttonClass, "col-span-2")} onClick={() => inputDigit("0")}>
          0
        </Button>
        <Button variant="outline" className={buttonClass} onClick={inputDecimal}>
          ,
        </Button>
        <Button variant="default" className={cn(buttonClass, "bg-orange-500 hover:bg-orange-600")} onClick={calculate}>
          =
        </Button>
      </div>
    </div>
  )
}
