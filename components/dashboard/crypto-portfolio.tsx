import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, Plus } from "lucide-react"
import Link from "next/link"

interface CryptoPortfolioProps {
  cryptoWallets: any[]
}

export function CryptoPortfolio({ cryptoWallets }: CryptoPortfolioProps) {
  const mockCryptoData = [
    {
      symbol: "BTC",
      name: "Bitcoin",
      balance: 0.00234,
      value: 89420.5,
      change: 2.34,
      changeType: "up",
    },
    {
      symbol: "ETH",
      name: "Ethereum",
      balance: 0.1567,
      value: 3240.8,
      change: -1.23,
      changeType: "down",
    },
    {
      symbol: "USDT",
      name: "Tether",
      balance: 150.0,
      value: 1.0,
      change: 0.01,
      changeType: "up",
    },
  ]

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const totalPortfolioValue = mockCryptoData.reduce((total, crypto) => {
    return total + crypto.balance * crypto.value
  }, 0)

  return (
    <Card className="border-border/50">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-xl">Crypto Portfolio</CardTitle>
        <Link href="/dashboard/crypto">
          <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
            <Plus className="h-4 w-4 mr-2" />
            Manage
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-muted/30">
            <p className="text-sm text-muted-foreground mb-1">Total Portfolio Value</p>
            <p className="text-2xl font-bold text-foreground">{formatCurrency(totalPortfolioValue)}</p>
            <div className="flex items-center space-x-1 text-sm text-green-600 mt-1">
              <TrendingUp className="h-3 w-3" />
              <span>+5.67% (24h)</span>
            </div>
          </div>

          <div className="space-y-3">
            {mockCryptoData.map((crypto) => (
              <div
                key={crypto.symbol}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-primary">{crypto.symbol}</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">{crypto.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {crypto.balance} {crypto.symbol}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-sm">{formatCurrency(crypto.balance * crypto.value)}</p>
                  <div
                    className={`flex items-center space-x-1 text-xs ${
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

          <Link href="/dashboard/crypto">
            <Button variant="outline" className="w-full bg-transparent">
              View Full Portfolio
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
