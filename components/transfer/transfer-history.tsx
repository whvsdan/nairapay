import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, ArrowDownLeft } from "lucide-react"

interface TransferHistoryProps {
  transfers: any[]
  currentUserId: string
}

export function TransferHistory({ transfers, currentUserId }: TransferHistoryProps) {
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

  const getTransferType = (transfer: any) => {
    return transfer.sender_id === currentUserId ? "sent" : "received"
  }

  const getOtherParty = (transfer: any) => {
    return transfer.sender_id === currentUserId ? transfer.receiver : transfer.sender
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "failed":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      case "cancelled":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-xl">Recent Transfers</CardTitle>
      </CardHeader>
      <CardContent>
        {transfers.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No transfers yet</p>
            <p className="text-sm text-muted-foreground mt-2">Your transfer history will appear here</p>
          </div>
        ) : (
          <div className="space-y-4">
            {transfers.map((transfer) => {
              const type = getTransferType(transfer)
              const otherParty = getOtherParty(transfer)
              const isPositive = type === "received"

              return (
                <div
                  key={transfer.id}
                  className="flex items-center space-x-4 p-4 rounded-lg hover:bg-muted/50 transition-colors border border-border/30"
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
                          {otherParty?.user_tag} • {formatDate(transfer.created_at)}
                        </p>
                        <p className="text-xs text-muted-foreground font-mono">Ref: {transfer.reference_id}</p>
                      </div>
                      <div className="text-right">
                        <p className={`font-semibold ${isPositive ? "text-green-600" : "text-foreground"}`}>
                          {isPositive ? "+" : "-"}
                          {formatAmount(transfer.amount)}
                        </p>
                        <Badge variant="secondary" className={`text-xs ${getStatusColor(transfer.status)}`}>
                          {transfer.status}
                        </Badge>
                      </div>
                    </div>
                    {transfer.description && (
                      <p className="text-sm text-muted-foreground mt-1 truncate">{transfer.description}</p>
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
