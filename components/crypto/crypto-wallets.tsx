"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Send, Download, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface CryptoWalletsProps {
  cryptoWallets: any[]
  userId: string
}

export function CryptoWallets({ cryptoWallets, userId }: CryptoWalletsProps) {
  // Mock data for demonstration
  const mockWallets = [
    {
      id: "1",
      cryptocurrency: "BTC",
      name: "Bitcoin",
      balance: 0.00234567,
      value: 89420.5,
      change: 2.34,
      changeType: "up",
      address: "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",
      icon: "₿",
    },
    {
      id: "2",
      cryptocurrency: "ETH",
      name: "Ethereum",
      balance: 0.15674,
      value: 3240.8,
      change: -1.23,
      changeType: "down",
      address: "0x742d35Cc6634C0532925a3b8D4C0532925a3b8D4",
      icon: "Ξ",
    },
    {
      id: "3",
      cryptocurrency: "USDT",
      name: "Tether",
      balance: 150.0,
      value: 1.0,
      change: 0.01,
      changeType: "up",
      address: "0x742d35Cc6634C0532925a3b8D4C0532925a3b8D4",
      icon: "₮",
    },
  ]

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const formatCrypto = (amount: number, symbol: string) => {
    return `${amount.toFixed(8)} ${symbol}`
  }

  const truncateAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  return (
    <Card className="border-border/50">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-xl">Your Wallets</CardTitle>
        <Button variant="outline" size="sm" className="bg-transparent">
          Add Wallet
        </Button>
      </CardHeader>
      <CardContent>
        {mockWallets.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No crypto wallets yet</p>
            <p className="text-sm text-muted-foreground mt-2">Create your first wallet to start trading</p>
            <Button className="mt-4 nairapay-gradient text-white hover:opacity-90">Create Wallet</Button>
          </div>
        ) : (
          <div className="space-y-4">
            {mockWallets.map((wallet) => (
              <div
                key={wallet.id}
                className="flex items-center justify-between p-4 rounded-lg border border-border/50 hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-xl font-bold text-primary">{wallet.icon}</span>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold text-foreground">{wallet.name}</h3>
                      <Badge variant="secondary" className="text-xs">
                        {wallet.cryptocurrency}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{truncateAddress(wallet.address)}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatCrypto(wallet.balance, wallet.cryptocurrency)}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-semibold text-foreground">{formatCurrency(wallet.balance * wallet.value)}</p>
                  <div
                    className={`flex items-center justify-end space-x-1 text-sm ${
                      wallet.changeType === "up" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {wallet.changeType === "up" ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    <span>{Math.abs(wallet.change)}%</span>
                  </div>
                  <div className="flex items-center space-x-2 mt-2">
                    <Button size="sm" variant="outline" className="h-8 px-2 bg-transparent">
                      <Send className="h-3 w-3 mr-1" />
                      Send
                    </Button>
                    <Button size="sm" variant="outline" className="h-8 px-2 bg-transparent">
                      <Download className="h-3 w-3 mr-1" />
                      Receive
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-3 w-3" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Transaction History</DropdownMenuItem>
                        <DropdownMenuItem>Export Private Key</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Delete Wallet</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
