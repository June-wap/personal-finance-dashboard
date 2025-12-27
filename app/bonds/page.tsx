import { AssetDashboard } from "@/components/dashboard/AssetDashboard"
import { AssetClass } from "@/lib/calculations"

const bondsAsset: AssetClass = {
    id: "bonds",
    name: "Government Bonds",
    riskLevel: "Medium",
    volatility: 0.05,
    expectedReturn: 0.055 // 5.5%
}

export default function BondsPage() {
    return (
        <AssetDashboard
            asset={bondsAsset}
            title="Government Bonds"
            description="Moderate risk with fixed income generation. Treasury and corporate bond analysis."
        />
    )
}
