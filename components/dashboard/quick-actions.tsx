import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Send, Download, CreditCard, Smartphone, QrCode, History } from "lucide-react"
import Link from "next/link"

export function QuickActions() {
  const actions = [
    {
      title: "Send Money",
      description: "Transfer to user tag",
      icon: Send,
      href: "/dashboard/transfer",
      color: "nairapay-gradient",
    },
    {
      title: "Request Money",
      description: "Generate payment link",
      icon: Download,
      href: "/dashboard/request",
      color: "bg-blue-500",
    },
    {
      title: "Pay Bills",
      description: "Utilities & services",
      icon: CreditCard,
      href: "/dashboard/bills",
      color: "bg-purple-500",
    },
    {
      title: "Buy Airtime",
      description: "Mobile top-up",
      icon: Smartphone,
      href: "/dashboard/airtime",
      color: "bg-orange-500",
    },
    {
      title: "QR Payment",
      description: "Scan to pay",
      icon: QrCode,
      href: "/dashboard/qr",
      color: "bg-indigo-500",
    },
    {
      title: "Transaction History",
      description: "View all activity",
      icon: History,
      href: "/dashboard/transactions",
      color: "bg-gray-500",
    },
  ]

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-xl">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action) => (
            <Link key={action.title} href={action.href}>
              <Button
                variant="ghost"
                className="h-auto p-4 flex flex-col items-center space-y-2 hover:bg-muted/50 w-full"
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${action.color}`}>
                  <action.icon className="h-5 w-5 text-white" />
                </div>
                <div className="text-center">
                  <p className="font-medium text-sm">{action.title}</p>
                  <p className="text-xs text-muted-foreground">{action.description}</p>
                </div>
              </Button>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
