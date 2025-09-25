import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ArrowUpRight, ArrowDownLeft, ExternalLink } from "lucide-react"
import Link from "next/link"

interface RecentTransactionsProps {
  transactions: any[]
  currentUserId: string
}

export function RecentTransactions({ transactions, currentUserId }: RecentTransactionsProps) {
  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getTransactionType = (transaction: any) => {
    return transaction.sender_id === currentUserId ? "sent" : "received"
  }

  const getOtherParty = (transaction: any) => {
    return transaction.sender_id === currentUserId ? transaction.receiver : transaction.sender
  }

  return (
    <Card className="border-border/50">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-xl">Recent Transactions</CardTitle>
        <Link href="/dashboard/transactions">
          <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
            View All
            <ExternalLink className="h-4 w-4 ml-2" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        {transactions.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No transactions yet</p>
            <p className="text-sm text-muted-foreground mt-2">
              Start by sending money to someone or adding funds to your wallet
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {transactions.map((transaction) => {
              const type = getTransactionType(transaction)
              const otherParty = getOtherParty(transaction)
              const isPositive = type === "received"

              return (
                <div
                  key={transaction.id}
                  className="flex items-center space-x-4 p-4 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="relative">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={otherParty?.avatar_url || "/placeholder.svg"} />
                      <AvatarFallback className="bg-muted">{otherParty?.full_name?.[0] || "U"}</AvatarFallback>
                    </Avatar>
                    <div
                      className={`absolute -bottom-1 -right-1 h-5 w-5 rounded-full flex items-center justify-center ${
                        isPositive ? "bg-green-500" : "bg-blue-500"
                      }`}
                    >
                      {isPositive ? (
                        <ArrowDownLeft className="h-3 w-3 text-white" />
                      ) : (
                        <ArrowUpRight className="h-3 w-3 text-white" />
                      )}
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-foreground truncate">
                          {type === "sent"
                            ? `To ${otherParty?.full_name || "Unknown"}`
                            : `From ${otherParty?.full_name || "Unknown"}`}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {otherParty?.user_tag} • {formatDate(transaction.created_at)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className={`font-semibold ${isPositive ? "text-green-600" : "text-foreground"}`}>
                          {isPositive ? "+" : "-"}
                          {formatAmount(transaction.amount)}
                        </p>
                        <p
                          className={`text-xs capitalize ${
                            transaction.status === "completed"
                              ? "text-green-600"
                              : transaction.status === "pending"
                                ? "text-yellow-600"
                                : "text-red-600"
                          }`}
                        >
                          {transaction.status}
                        </p>
                      </div>
                    </div>
                    {transaction.description && (
                      <p className="text-sm text-muted-foreground mt-1 truncate">{transaction.description}</p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
