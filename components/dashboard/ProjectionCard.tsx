"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, DollarSign } from "lucide-react"
import { cn } from "@/lib/utils"

interface ProjectionCardProps {
    totalValue: number
    totalReturn: number
    percentageReturn: number
    initialAmount: number
}

export function ProjectionCard({ totalValue, totalReturn, percentageReturn, initialAmount }: ProjectionCardProps) {
    const isPositive = totalReturn >= 0

    return (
        <Card>
            <CardHeader>
                <CardTitle>Projected Returns</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Total Projected Value</p>
                    <div className="text-4xl font-bold tracking-tight flex items-baseline gap-1">
                        <span className="text-muted-foreground text-2xl">$</span>
                        {totalValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Total Profit</p>
                        <div className={cn("text-xl font-bold flex items-center gap-1", isPositive ? "text-emerald-500" : "text-red-500")}>
                            {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                            ${Math.abs(totalReturn).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                        </div>
                    </div>
                    <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">ROI</p>
                        <div className={cn("text-xl font-bold", isPositive ? "text-emerald-500" : "text-red-500")}>
                            {percentageReturn.toFixed(2)}%
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
