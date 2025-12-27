"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { PiggyBank, FileText, TrendingUp, Bitcoin, LayoutDashboard } from "lucide-react"

const routes = [
    { name: "Savings", path: "/savings", icon: PiggyBank },
    { name: "Bonds", path: "/bonds", icon: FileText },
    { name: "Index Funds", path: "/index-funds", icon: TrendingUp },
    { name: "Crypto", path: "/crypto", icon: Bitcoin },
]

export function Sidebar() {
    const pathname = usePathname()

    return (
        <div className="flex h-full w-64 flex-col border-r bg-card text-card-foreground">
            <div className="p-6">
                <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2 text-primary">
                    <LayoutDashboard className="h-6 w-6" /> FinRisk
                </h1>
            </div>
            <nav className="flex-1 space-y-2 p-4">
                {routes.map((route) => (
                    <Button
                        key={route.path}
                        asChild
                        variant={pathname === route.path ? "secondary" : "ghost"}
                        className="w-full justify-start text-lg h-12"
                    >
                        <Link href={route.path}>
                            <route.icon className="mr-3 h-5 w-5" />
                            {route.name}
                        </Link>
                    </Button>
                ))}
            </nav>
            <div className="p-4 border-t text-sm text-muted-foreground text-center">
                © 2024 FinRisk Dashboard
            </div>
        </div>
    )
}
