"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, Eye, EyeOff, Plus } from "lucide-react"
import { useState } from "react"

interface CryptoOverviewProps {
  cryptoWallets: any[]
}

export function CryptoOverview({ cryptoWallets }: CryptoOverviewProps) {
  const [showBalance, setShowBalance] = useState(true)

  // Mock data for demonstration
  const mockPortfolioData = {
    totalValue: 12450.75,
    change24h: 5.67,
    changeType: "up" as const,
    totalCoins: 3,
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Portfolio Overview</h2>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowBalance(!showBalance)}
            className="text-muted-foreground hover:text-foreground"
          >
            {showBalance ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </Button>
          <Button className="nairapay-gradient text-white hover:opacity-90">
            <Plus className="h-4 w-4 mr-2" />
            Add Crypto
          </Button>
        </div>
      </div>

      <Card className="nairapay-card text-white">
        <CardContent className="p-8">
          <div className="space-y-6">
            <div>
              <p className="text-gray-300 text-sm mb-2">Total Portfolio Value</p>
              <p className="text-4xl font-bold">
                {showBalance ? formatCurrency(mockPortfolioData.totalValue) : "••••••••"}
              </p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div
                  className={`flex items-center space-x-2 ${
                    mockPortfolioData.changeType === "up" ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {mockPortfolioData.changeType === "up" ? (
                    <TrendingUp className="h-4 w-4" />
                  ) : (
                    <TrendingDown className="h-4 w-4" />
                  )}
                  <span className="text-sm">
                    {mockPortfolioData.changeType === "up" ? "+" : ""}
                    {mockPortfolioData.change24h}% (24h)
                  </span>
                </div>
                <div className="flex items-center space-x-2 text-gray-300">
                  <span className="text-sm">{mockPortfolioData.totalCoins} Assets</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <Button className="bg-white text-black hover:bg-gray-100">Buy Crypto</Button>
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-black bg-transparent"
              >
                Sell Crypto
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">24h Change</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">+$687.45</div>
            <div className="flex items-center space-x-1 text-sm text-green-600">
              <TrendingUp className="h-3 w-3" />
              <span>+5.67%</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Best Performer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">BTC</div>
            <div className="flex items-center space-x-1 text-sm text-green-600">
              <TrendingUp className="h-3 w-3" />
              <span>+8.2%</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">47</div>
            <div className="flex items-center space-x-1 text-sm text-muted-foreground">
              <span>This month</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
