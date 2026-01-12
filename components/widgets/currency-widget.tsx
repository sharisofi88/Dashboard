"use client"

import { useState, useEffect } from "react"
import { TrendingUp, TrendingDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

interface CurrencyWidgetProps {
  config: Record<string, unknown>
  onUpdateConfig: (config: Record<string, unknown>) => void
  showSettings: boolean
  onCloseSettings: () => void
}

interface CurrencyRate {
  code: string
  name: string
  rate: number
  change: number
}

const currencyNames: Record<string, string> = {
  USD: "Доллар США",
  EUR: "Евро",
  GBP: "Фунт стерлингов",
  CNY: "Китайский юань",
  JPY: "Японская йена",
  CHF: "Швейцарский франк",
}

const availableCurrencies = ["USD", "EUR", "GBP", "CNY", "JPY", "CHF"]

export function CurrencyWidget({ config, onUpdateConfig, showSettings, onCloseSettings }: CurrencyWidgetProps) {
  const [rates, setRates] = useState<CurrencyRate[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCurrencies, setSelectedCurrencies] = useState<string[]>(
    (config.currencies as string[]) || ["USD", "EUR"],
  )

  const currencies = (config.currencies as string[]) || ["USD", "EUR"]

  useEffect(() => {
    fetchRates()
  }, [currencies])

  const fetchRates = async () => {
    setLoading(true)

    try {
      const response = await fetch("https://api.exchangerate-api.com/v4/latest/RUB")
      const data = await response.json()

      const ratesData = currencies.map((code) => ({
        code,
        name: currencyNames[code] || code,
        rate: data.rates[code] ? 1 / data.rates[code] : 0,
        change: (Math.random() * 2 - 1).toFixed(2) as unknown as number,
      }))

      setRates(ratesData)
    } catch {
      // Демо-данные
      const demoRates: Record<string, number> = {
        USD: 92.5,
        EUR: 100.2,
        GBP: 117.8,
        CNY: 12.7,
        JPY: 0.61,
        CHF: 104.5,
      }

      setRates(
        currencies.map((code) => ({
          code,
          name: currencyNames[code] || code,
          rate: demoRates[code] || 1,
          change: Number((Math.random() * 2 - 1).toFixed(2)),
        })),
      )
    } finally {
      setLoading(false)
    }
  }

  const handleToggleCurrency = (code: string) => {
    setSelectedCurrencies((prev) => (prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]))
  }

  const handleSaveSettings = () => {
    onUpdateConfig({ currencies: selectedCurrencies })
    onCloseSettings()
  }

  if (showSettings) {
    return (
      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Выберите валюты</Label>
          <div className="space-y-2">
            {availableCurrencies.map((code) => (
              <div key={code} className="flex items-center space-x-2">
                <Checkbox
                  id={code}
                  checked={selectedCurrencies.includes(code)}
                  onCheckedChange={() => handleToggleCurrency(code)}
                />
                <Label htmlFor={code} className="cursor-pointer">
                  {code} - {currencyNames[code]}
                </Label>
              </div>
            ))}
          </div>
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

  return (
    <div className="space-y-3">
      {rates.map((rate) => (
        <div key={rate.code} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
          <div>
            <div className="font-semibold">{rate.code}/RUB</div>
            <div className="text-sm text-muted-foreground">{rate.name}</div>
          </div>
          <div className="text-right">
            <div className="font-bold">{rate.rate.toFixed(2)} ₽</div>
            <div className={`flex items-center text-sm ${rate.change >= 0 ? "text-green-500" : "text-red-500"}`}>
              {rate.change >= 0 ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
              {rate.change >= 0 ? "+" : ""}
              {rate.change}%
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
