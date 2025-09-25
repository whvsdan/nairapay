"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Eye, EyeOff, TrendingUp, Plus, Minus } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

interface WalletOverviewProps {
  wallet: any
}

export function WalletOverview({ wallet }: WalletOverviewProps) {
  const [showBalance, setShowBalance] = useState(true)

  const balance = wallet?.balance || 0
  const formattedBalance = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
  }).format(balance)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Wallet Overview</h2>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setShowBalance(!showBalance)}
          className="text-muted-foreground hover:text-foreground"
        >
          {showBalance ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
        </Button>
      </div>

      <Card className="nairapay-card text-white">
        <CardContent className="p-8">
          <div className="space-y-6">
            <div>
              <p className="text-gray-300 text-sm mb-2">Total Balance</p>
              <p className="text-4xl font-bold">{showBalance ? formattedBalance : "••••••••"}</p>
            </div>

            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2 text-green-400">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm">+2.5% this month</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <span className="text-sm">Last updated: Just now</span>
              </div>
            </div>

            <div className="flex space-x-4 pt-4">
              <Link href="/dashboard/wallet" className="flex-1">
                <Button className="w-full bg-white text-black hover:bg-gray-100">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Money
                </Button>
              </Link>
              <Link href="/dashboard/wallet" className="flex-1">
                <Button
                  variant="outline"
                  className="w-full border-white text-white hover:bg-white hover:text-black bg-transparent"
                >
                  <Minus className="h-4 w-4 mr-2" />
                  Withdraw
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">This Month</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">₦45,230</div>
            <div className="flex items-center space-x-1 text-sm text-green-600">
              <TrendingUp className="h-3 w-3" />
              <span>+12%</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Sent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">₦128,450</div>
            <div className="flex items-center space-x-1 text-sm text-muted-foreground">
              <span>23 transactions</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Received</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">₦89,320</div>
            <div className="flex items-center space-x-1 text-sm text-muted-foreground">
              <span>18 transactions</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
