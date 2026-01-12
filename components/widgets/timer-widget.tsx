"use client"

import { useState, useEffect, useRef } from "react"
import { Play, Pause, RotateCcw, Coffee, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

interface TimerWidgetProps {
  config: Record<string, unknown>
  onUpdateConfig: (config: Record<string, unknown>) => void
  showSettings: boolean
  onCloseSettings: () => void
}

type TimerMode = "work" | "break"

export function TimerWidget({ config, onUpdateConfig, showSettings, onCloseSettings }: TimerWidgetProps) {
  const workTime = (config.workTime as number) || 25
  const breakTime = (config.breakTime as number) || 5

  const [mode, setMode] = useState<TimerMode>("work")
  const [timeLeft, setTimeLeft] = useState(workTime * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [workTimeInput, setWorkTimeInput] = useState(workTime.toString())
  const [breakTimeInput, setBreakTimeInput] = useState(breakTime.toString())

  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    audioRef.current = new Audio(
      "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2teleQkKb6rkYkpAVJTN2ndhCAJFnOLirGMGAUKZ4eSraQMBRJri4q1qAwFFmuHjrmsFAkaZ4OSwawYDR5jf5bBsBwRIl97ls20IBUmW3eW0bgkGSpXc5rRuCgdLlNvmtW8LCEyT2ua1cAwJTZHZ5rZxDQpOkNjntnEOC0+P1+e3cg8MUJDW6LdzEA1RjtXot3QRDlKN1Om4dRIPU4zT6bh1ExBUi9LpuXYUEVWK0em5dxUTVonQ6rp4FhRXiM/qungXFViHzuu7eRgWWYbN67t6GRdahs3rvHobGFuFzOy8ex0ZXITLrL18HhpdhMusvX0fG16Dyqy+fiAcX4LKrb5/IRxggsmtv4AiHWGCya3AgCMeYoHIrsCAJB9jgMiuwYElIGSAx6/CgSYhZX/HsMOCJyJmfseyw4MoI2Z+x7LEhCkkaH3HssSFKiVoe8eyxYYrJml7yLPGhywnaXvJtMiILShoe8m1yYktKGh7ybbKii4paXzJt8uLLylqfMq4zIwwKmt8y7nNjTIra3zLus6OMyxsfMy7z480LW19zLzRkDUtbn3NvdKRNi5vfs690pI3L3B+z77TkzgwcH/Qv9SUOTFxf9HA1ZU6MnGA0sDVljszcoDSwNaXPDRzgdPA1pg9NXSBw8HXmT42dYDDwtibPzd2f8PC2Zo/OHeAwsTanEA5d3/CxduuQTp3fsPF261CPHd+w8bcsEM9d37Dxty9RD53fsPH3b5FP3d+w8fevkVAdn/Dx96/RkF2fsLI38BHQXZ+wsngwUhCdn7Cyt/BSUJlfMLK4MJKRGVxwsvhwktFZGfCy+HDTEZjY8LL4cRNR2NfwsvixU5IYlvCzOPGT0liWMHM48dQSmFVwM3kyFFLYVLAzuTJUkxgTsDO5cpTTF9MwM/mzFRNX0rA0ObNVU5eSMDR581WTl5Hv9Ho0FdPXUW/0ujRWFBcQ7/T6dJZUVtCv9Tp01pRWkC/1OrUWlJZP7/V69VbU1g+v9br1lxUVz6/1+vXXVVWPr/X7NhgVlU+v9js2WFXUz7A2ezaY1hSP8DZ7NtjWVI/wdrt3GRZVD/A2u7dZVpUQMHb793nW1VBwdvv3uddVkLB3O/f6V5XQ8Hd8ODqX1hEwt7w4OtgWUXC3vHh7GFZR8Pf8eLtY1pIw+Dy4u1kW0nD4PLi7mVcSsTh8+PvZlxLxOHz5O9nXUzE4vTl8GheTcTi9OXxaV9OxeP15fFqYE/F4/Xm8mthUMXk9ebza2JRxeX25/RsYlLG5vbn9G1jU8bm9+j1bmRT",
    )
  }, [])

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      // Уведомление о завершении
      audioRef.current?.play()
      if (Notification.permission === "granted") {
        new Notification(mode === "work" ? "Время отдыхать!" : "Время работать!")
      } else {
        alert(mode === "work" ? "Время отдыхать!" : "Время работать!")
      }

      // Переключение режима
      if (mode === "work") {
        setMode("break")
        setTimeLeft(breakTime * 60)
      } else {
        setMode("work")
        setTimeLeft(workTime * 60)
      }
      setIsRunning(false)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isRunning, timeLeft, mode, workTime, breakTime])

  const toggleTimer = () => {
    if (!isRunning && Notification.permission === "default") {
      Notification.requestPermission()
    }
    setIsRunning(!isRunning)
  }

  const resetTimer = () => {
    setIsRunning(false)
    setTimeLeft(mode === "work" ? workTime * 60 : breakTime * 60)
  }

  const switchMode = (newMode: TimerMode) => {
    setMode(newMode)
    setIsRunning(false)
    setTimeLeft(newMode === "work" ? workTime * 60 : breakTime * 60)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleSaveSettings = () => {
    onUpdateConfig({
      workTime: Number.parseInt(workTimeInput) || 25,
      breakTime: Number.parseInt(breakTimeInput) || 5,
    })
    setTimeLeft((Number.parseInt(workTimeInput) || 25) * 60)
    onCloseSettings()
  }

  if (showSettings) {
    return (
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="workTime">Время работы (мин)</Label>
          <Input
            id="workTime"
            type="number"
            value={workTimeInput}
            onChange={(e) => setWorkTimeInput(e.target.value)}
            min="1"
            max="120"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="breakTime">Время перерыва (мин)</Label>
          <Input
            id="breakTime"
            type="number"
            value={breakTimeInput}
            onChange={(e) => setBreakTimeInput(e.target.value)}
            min="1"
            max="60"
          />
        </div>
        <div className="flex gap-2">
          <Button onClick={handleSaveSettings}>Сохранить</Button>
          <Button variant="outline" onClick={onCloseSettings}>
            Отмена
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-center gap-2">
        <Button
          variant={mode === "work" ? "default" : "outline"}
          size="sm"
          onClick={() => switchMode("work")}
          className="gap-2"
        >
          <Briefcase className="h-4 w-4" />
          Работа
        </Button>
        <Button
          variant={mode === "break" ? "default" : "outline"}
          size="sm"
          onClick={() => switchMode("break")}
          className="gap-2"
        >
          <Coffee className="h-4 w-4" />
          Перерыв
        </Button>
      </div>

      <div className="text-center">
        <div className="text-6xl font-mono font-bold text-primary">{formatTime(timeLeft)}</div>
        <p className="text-muted-foreground mt-2">{mode === "work" ? "Время сосредоточиться" : "Отдохните немного"}</p>
      </div>

      <div className="flex justify-center gap-2">
        <Button
          onClick={toggleTimer}
          className={cn(isRunning ? "bg-orange-500 hover:bg-orange-600" : "bg-green-500 hover:bg-green-600")}
        >
          {isRunning ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
          {isRunning ? "Пауза" : "Старт"}
        </Button>
        <Button variant="destructive" onClick={resetTimer}>
          <RotateCcw className="h-4 w-4 mr-2" />
          Сброс
        </Button>
      </div>
    </div>
  )
}
