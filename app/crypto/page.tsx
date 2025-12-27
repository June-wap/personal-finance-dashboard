import { AssetDashboard } from "@/components/dashboard/AssetDashboard"
import { AssetClass } from "@/lib/calculations"

const cryptoAsset: AssetClass = {
    id: "crypto",
    name: "Cryptocurrency",
    riskLevel: "Very High",
    volatility: 0.60,
    expectedReturn: 0.18 // Speculative
}

export default function CryptoPage() {
    return (
        <AssetDashboard
            asset={cryptoAsset}
            title="Cryptocurrency"
            description="High-volatility speculative assets. Bitcoin and Ethereum risk analysis."
        />
    )
}
