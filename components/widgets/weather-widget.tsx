"use client"

import { useState, useEffect } from "react"
import { Droplets, Wind, Thermometer, MapPin } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

interface WeatherWidgetProps {
  config: Record<string, unknown>
  onUpdateConfig: (config: Record<string, unknown>) => void
  showSettings: boolean
  onCloseSettings: () => void
}

interface WeatherData {
  temp: number
  feels_like: number
  humidity: number
  description: string
  wind: number
  city: string
  icon: string
}

export function WeatherWidget({ config, onUpdateConfig, showSettings, onCloseSettings }: WeatherWidgetProps) {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [cityInput, setCityInput] = useState((config.city as string) || "Москва")

  const city = (config.city as string) || "Москва"

  useEffect(() => {
    fetchWeather()
  }, [city])

  const fetchWeather = async () => {
    setLoading(true)
    setError(null)

    try {
      const apiKey = "3064ca04075379ac745a516ae336922c"
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}&lang=ru`,
      )

      if (!response.ok) throw new Error("Город не найден")

      const data = await response.json()
      setWeather({
        temp: Math.round(data.main.temp),
        feels_like: Math.round(data.main.feels_like),
        humidity: data.main.humidity,
        description: data.weather[0].description,
        wind: Math.round(data.wind.speed),
        city: data.name,
        icon: data.weather[0].icon,
      })
    } catch {
      // Демо-данные
      setWeather({
        temp: Math.floor(Math.random() * 30) - 5,
        feels_like: Math.floor(Math.random() * 30) - 5,
        humidity: Math.floor(Math.random() * 100),
        description: ["Солнечно", "Облачно", "Дождь", "Снег"][Math.floor(Math.random() * 4)],
        wind: Math.floor(Math.random() * 10),
        city: city,
        icon: "04d",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSaveSettings = () => {
    onUpdateConfig({ city: cityInput })
    onCloseSettings()
  }

  if (showSettings) {
    return (
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="city">Город</Label>
          <Input
            id="city"
            value={cityInput}
            onChange={(e) => setCityInput(e.target.value)}
            placeholder="Введите город"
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

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-transparent"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-4">
        <p className="text-destructive mb-2">{error}</p>
        <Button size="sm" onClick={fetchWeather}>
          Повторить
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-muted-foreground">
        <MapPin className="h-4 w-4" />
        <span>{weather?.city}</span>
      </div>

      <div className="flex items-center gap-4">
        <img
          src={`https://openweathermap.org/img/wn/${weather?.icon}@2x.png`}
          alt={weather?.description}
          className="w-16 h-16"
        />
        <div>
          <div className="text-4xl font-bold">{weather?.temp}°C</div>
          <div className="text-muted-foreground capitalize">{weather?.description}</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 pt-4 border-t">
        <div className="flex flex-col items-center">
          <Thermometer className="h-5 w-5 text-muted-foreground mb-1" />
          <span className="text-sm text-muted-foreground">Ощущается</span>
          <span className="font-semibold">{weather?.feels_like}°C</span>
        </div>
        <div className="flex flex-col items-center">
          <Droplets className="h-5 w-5 text-muted-foreground mb-1" />
          <span className="text-sm text-muted-foreground">Влажность</span>
          <span className="font-semibold">{weather?.humidity}%</span>
        </div>
        <div className="flex flex-col items-center">
          <Wind className="h-5 w-5 text-muted-foreground mb-1" />
          <span className="text-sm text-muted-foreground">Ветер</span>
          <span className="font-semibold">{weather?.wind} м/с</span>
        </div>
      </div>
    </div>
  )
}
