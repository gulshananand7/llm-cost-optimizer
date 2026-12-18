import { describe, it, expect } from "vitest";
import {
    calculateWorkload,
    calculatePortfolio,
} from "./costCalculator";
import { vi } from "vitest";

vi.mock("../data/pricing", () => ({
    pricing: {
        OpenAI: {
            Frontier: {
                input: 10,
                output: 20,
                cachedInput: 2,
                tier: 3,
            },
            Mid: {
                input: 5,
                output: 10,
                cachedInput: 1,
                tier: 2,
            },
            Small: {
                input: 2,
                output: 4,
                cachedInput: 0.5,
                tier: 1,
            },
        },
    },

    optimizationSettings: {
        batchDiscount: 0.2,
        committedCapacityDiscount: 0.1,
    },
}));



describe("LLM Cost Calculator Tests", () => {

    const workload = {
        id: 1,
        provider: "OpenAI",
        model: "Frontier",
        requests: 100,
        inputTokens: 1000,
        outputTokens: 0,
        repeatedPrefix: 0,
        batchShare: 0,
        quality: "Must stay frontier",
    };

    // 1. Basic cost calculation
    it("should calculate the original workload cost correctly", () => {
        const result = calculateWorkload(workload);

        expect(result.currentCost).toBeCloseTo(1);
    });

    // 2. Prompt caching savings
    it("should calculate prompt caching savings correctly", () => {
        const result = calculateWorkload({
            ...workload,
            repeatedPrefix: 50,
        });

        expect(result.cacheSavings).toBeCloseTo(0.4);
    });

    // 3. Batch processing savings
    it("should calculate batch processing savings correctly", () => {
        const result = calculateWorkload({
            ...workload,
            batchShare: 50,
        });

        expect(result.batchSavings).toBeCloseTo(0.1);
    });

    // 4. Model downgrade savings
    it("should recommend a cheaper eligible model", () => {
        const result = calculateWorkload({
            ...workload,
            quality: "Balanced",
        });

        expect(result.recommendedModel).toBe("Small");
        expect(result.modelDowngradeSavings).toBeGreaterThan(0);
    });

    // 5. Committed capacity savings
    it("should apply committed capacity discount when enabled", () => {
        const result = calculateWorkload(workload, true);

        expect(result.committedCapacitySavings).toBeGreaterThan(0);
        expect(result.optimizedCost).toBeLessThan(result.currentCost);
    });

    // 6. No double counting of savings
    it("should not double-count optimization savings", () => {
        const result = calculateWorkload({
            ...workload,
            repeatedPrefix: 50,
            batchShare: 50,
        });

        const totalLeverSavings =
            result.cacheSavings +
            result.batchSavings +
            result.modelDowngradeSavings +
            result.committedCapacitySavings;

        const actualSavings =
            result.currentCost - result.optimizedCost;

        expect(totalLeverSavings).toBeCloseTo(actualSavings);
    });

    // 7. Invalid workload input
    it("should reject negative request values", () => {
        expect(() =>
            calculateWorkload({
                ...workload,
                requests: -100,
            })
        ).toThrow();
    });

    // 8. Portfolio calculation
    it("should calculate total portfolio cost correctly", () => {
        const result = calculatePortfolio([
            workload,
            { ...workload, id: 2 },
        ]);

        expect(result.currentCost).toBeCloseTo(2);
        expect(result.workloads).toHaveLength(2);
        expect(result.annualSavings).toBeCloseTo(
            result.totalSavings * 12
        );
    });

});
