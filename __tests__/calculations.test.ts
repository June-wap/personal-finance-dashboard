import { calculateProjectedReturns, calculateGrowth, AssetClass } from '@/lib/calculations'

describe('calculateGrowth', () => {
    it('calculates compound interest correctly', () => {
        // 100 * (1.1)^2 = 121
        expect(calculateGrowth(100, 2, 0.1)).toBeCloseTo(121)
    })
})

describe('calculateProjectedReturns', () => {
    const mockAsset: AssetClass = {
        id: 'test',
        name: 'Test Asset',
        riskLevel: 'Medium',
        volatility: 0.1,
        expectedReturn: 0.1
    }

    it('calculates total value and return correctly', () => {
        const result = calculateProjectedReturns(1000, 1, mockAsset)
        // 1000 * 1.1 = 1100
        expect(result.totalValue).toBeCloseTo(1100)
        expect(result.totalReturn).toBeCloseTo(100)
        expect(result.percentageReturn).toBeCloseTo(10)
    })

    it('calculates volatility range correctly', () => {
        const result = calculateProjectedReturns(1000, 1, mockAsset)
        // Range = 1100 * 0.1 * sqrt(1) = 110
        expect(result.maxProjection).toBeCloseTo(1210)
        expect(result.minProjection).toBeCloseTo(990)
    })
})
