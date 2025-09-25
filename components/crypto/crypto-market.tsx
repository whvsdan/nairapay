"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

export function CryptoMarket() {
  const marketData = [
    {
      symbol: "BTC",
      name: "Bitcoin",
      price: 89420.5,
      change: 2.34,
      changeType: "up",
      volume: "28.5B",
    },
    {
      symbol: "ETH",
      name: "Ethereum",
      price: 3240.8,
      change: -1.23,
      changeType: "down",
      volume: "15.2B",
    },
    {
      symbol: "BNB",
      name: "Binance Coin",
      price: 645.2,
      change: 0.87,
      changeType: "up",
      volume: "2.1B",
    },
    {
      symbol: "ADA",
      name: "Cardano",
      price: 1.23,
      change: -2.45,
      changeType: "down",
      volume: "1.8B",
    },
    {
      symbol: "SOL",
      name: "Solana",
      price: 234.56,
      change: 4.12,
      changeType: "up",
      volume: "3.4B",
    },
  ]

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-xl">Market Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {marketData.map((crypto) => (
            <div
              key={crypto.symbol}
              className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-primary">{crypto.symbol}</span>
                </div>
                <div>
                  <p className="font-medium text-sm">{crypto.symbol}</p>
                  <p className="text-xs text-muted-foreground">{crypto.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium text-sm">{formatCurrency(crypto.price)}</p>
                <div
                  className={`flex items-center justify-end space-x-1 text-xs ${
                    crypto.changeType === "up" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {crypto.changeType === "up" ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  <span>{Math.abs(crypto.change)}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
