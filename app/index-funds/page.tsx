import { AssetDashboard } from "@/components/dashboard/AssetDashboard"
import { AssetClass } from "@/lib/calculations"

const indexAsset: AssetClass = {
    id: "index",
    name: "S&P 500 Index",
    riskLevel: "High",
    volatility: 0.15,
    expectedReturn: 0.10 // 10% average
}

export default function IndexFundsPage() {
    return (
        <AssetDashboard
            asset={indexAsset}
            title="Index Funds (S&P 500)"
            description="Market exposure for long-term growth. Analyzes potential of broad market index funds."
        />
    )
}
