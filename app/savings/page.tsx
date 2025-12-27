import { AssetDashboard } from "@/components/dashboard/AssetDashboard"
import { AssetClass } from "@/lib/calculations"

const savingsAsset: AssetClass = {
    id: "savings",
    name: "High-Yield Savings",
    riskLevel: "Low",
    volatility: 0.01,
    expectedReturn: 0.045 // 4.5% APY
}

export default function SavingsPage() {
    return (
        <AssetDashboard
            asset={savingsAsset}
            title="Savings Account"
            description="Low-risk capital preservation with steady yields. Analysis of high-yield savings potential."
        />
    )
}
