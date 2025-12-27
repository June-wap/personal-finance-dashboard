"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface RiskVisualizerProps {
    riskLevel: 'Low' | 'Medium' | 'High' | 'Very High'
    volatility: number
}

export function RiskVisualizer({ riskLevel, volatility }: RiskVisualizerProps) {
    const getRiskColor = (level: string) => {
        switch (level) {
            case 'Low': return 'bg-emerald-500'
            case 'Medium': return 'bg-yellow-500'
            case 'High': return 'bg-orange-500'
            case 'Very High': return 'bg-red-500'
            default: return 'bg-primary'
        }
    }

    const getRiskPercentage = (level: string) => {
        switch (level) {
            case 'Low': return 25
            case 'Medium': return 50
            case 'High': return 75
            case 'Very High': return 100
            default: return 0
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Risk Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Risk Level</span>
                        <span className={cn("font-bold", getRiskColor(riskLevel).replace('bg-', 'text-'))}>{riskLevel}</span>
                    </div>
                    <div className="h-3 w-full rounded-full bg-secondary overflow-hidden">
                        <div
                            className={cn("h-full transition-all duration-500", getRiskColor(riskLevel))}
                            style={{ width: `${getRiskPercentage(riskLevel)}%` }}
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Historical Volatility</span>
                        <span className="font-mono text-lg font-bold">{(volatility * 100).toFixed(1)}%</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                        Standard deviation of annual returns based on 10-year historical data.
                    </p>
                </div>
            </CardContent>
        </Card>
    )
}
