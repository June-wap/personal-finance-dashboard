export interface AssetClass {
    id: string
    name: string
    riskLevel: 'Low' | 'Medium' | 'High' | 'Very High'
    volatility: number // Percentage, e.g., 0.05 for 5%
    expectedReturn: number // Annual return, e.g., 0.07 for 7%
}

export const calculateGrowth = (principal: number, years: number, rate: number): number => {
    return principal * Math.pow(1 + rate, years)
}

export const calculateProjectedReturns = (
    principal: number,
    years: number,
    asset: AssetClass
) => {
    const totalValue = calculateGrowth(principal, years, asset.expectedReturn)
    const totalReturn = totalValue - principal
    const percentageReturn = (totalReturn / principal) * 100

    // Simple volatility simulation (e.g. +/- volatility * sqrt(years))
    // This is a simplified "Cone of Uncertainty"
    const volatilityRange = totalValue * asset.volatility * Math.sqrt(years)

    return {
        totalValue,
        totalReturn,
        percentageReturn,
        minProjection: totalValue - volatilityRange,
        maxProjection: totalValue + volatilityRange,
    }
}
