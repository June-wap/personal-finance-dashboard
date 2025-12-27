"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { TimeSlider } from "./TimeSlider"
import { RiskVisualizer } from "./RiskVisualizer"
import { ProjectionCard } from "./ProjectionCard"
import { calculateProjectedReturns, AssetClass } from "@/lib/calculations"

interface AssetDashboardProps {
    asset: AssetClass
    title: string
    description: string
}

export function AssetDashboard({ asset, title, description }: AssetDashboardProps) {
    const [years, setYears] = useState(10)
    const [amount, setAmount] = useState(10000)

    const projections = useMemo(() => {
        return calculateProjectedReturns(amount, years, asset)
    }, [amount, years, asset])

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
                <p className="text-muted-foreground">{description}</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                <div className="lg:col-span-4 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Investment Parameters</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <Label>Initial Investment Amount ($)</Label>
                                <Input
                                    type="number"
                                    value={amount}
                                    onChange={(e) => setAmount(Number(e.target.value))}
                                    min={0}
                                />
                            </div>
                            <TimeSlider value={years} onValueChange={setYears} />
                        </CardContent>
                    </Card>

                    <ProjectionCard
                        totalValue={projections.totalValue}
                        totalReturn={projections.totalReturn}
                        percentageReturn={projections.percentageReturn}
                        initialAmount={amount}
                    />
                </div>

                <div className="lg:col-span-3 space-y-6">
                    <RiskVisualizer riskLevel={asset.riskLevel} volatility={asset.volatility} />

                    {/* Simple Chart Visualization placeholder or additional metrics */}
                    <Card className="bg-muted/50">
                        <CardHeader>
                            <CardTitle className="text-sm font-medium text-muted-foreground">Range of Outcomes (95% CI)</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center text-sm">
                                    <span>Optimistic</span>
                                    <span className="font-mono font-bold text-emerald-500">${projections.maxProjection.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span>Pessimistic</span>
                                    <span className="font-mono font-bold text-red-500">${projections.minProjection.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
