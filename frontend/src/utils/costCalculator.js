
import { pricing, optimizationSettings } from "../data/pricing";

// Convert percentage (e.g. 50) into decimal (0.50).
function toFraction(value) {
    const number = Number(value ?? 0);

    if (!Number.isFinite(number) || number < 0 || number > 100) {
        throw new Error("Percentage must be between 0 and 100.");
    }

    return number / 100;
}

// Calculate the original workload cost.
function calculateBaseCost(workload, modelPrice) {
    const requests = Number(workload.requests);
    const inputTokens = Number(workload.inputTokens);
    const outputTokens = Number(workload.outputTokens);

    if (
        !Number.isFinite(requests) ||
        !Number.isFinite(inputTokens) ||
        !Number.isFinite(outputTokens) ||
        requests < 0 ||
        inputTokens < 0 ||
        outputTokens < 0
    ) {
        throw new Error("Requests and token values must be valid non-negative numbers.");
    }

    const totalInputTokens = requests * inputTokens;
    const totalOutputTokens = requests * outputTokens;

    const inputCost =
        (totalInputTokens / 1_000_000) * modelPrice.input;

    const outputCost =
        (totalOutputTokens / 1_000_000) * modelPrice.output;

    return {
        totalInputTokens,
        totalOutputTokens,
        inputCost,
        outputCost,
        totalCost: inputCost + outputCost,
    };
}

// Apply caching first, then batch processing.
function calculateOptimizedModelCost(workload, modelPrice) {
    const base = calculateBaseCost(workload, modelPrice);

    const repeatedPrefixShare = toFraction(workload.repeatedPrefix);
    const batchShare = toFraction(workload.batchShare);

    // Step 1: Calculate prompt caching savings.
    const cachedInputTokens =
        base.totalInputTokens * repeatedPrefixShare;

    const cachedInputPrice =
        modelPrice.cachedInput ?? modelPrice.input;

    const cacheSavings =
        (cachedInputTokens / 1_000_000) *
        Math.max(0, modelPrice.input - cachedInputPrice);

    const costAfterCaching = base.totalCost - cacheSavings;

    // Step 2: Calculate batch processing savings.
    const batchDiscount = optimizationSettings.batchDiscount;

    const batchSavings =
        costAfterCaching * batchShare * batchDiscount;

    const costAfterBatch = costAfterCaching - batchSavings;

    return {
        ...base,
        cacheSavings,
        batchSavings,
        costAfterCaching,
        costAfterBatch,
    };
}

// Decide which model tiers are allowed.
function getAllowedTier(quality) {
    if (quality === "Must stay frontier") {
        return [3];
    }

    if (quality === "Cheapest that works") {
        return [1];
    }

    return [1, 2];
}

// Find the 3 cheapest eligible alternatives across all providers.
function findTopAlternatives(workload) {
    const currentModelPrice =
        pricing[workload.provider]?.[workload.model];

    if (!currentModelPrice) {
        throw new Error(
            `Pricing not found for ${workload.provider} - ${workload.model}`
        );
    }

    const allowedTiers = getAllowedTier(workload.quality);

    const currentOptimized = calculateOptimizedModelCost(
        workload,
        currentModelPrice
    );

    const candidates = [];

    // Check every provider and its available models.
    Object.entries(pricing).forEach(([providerName, models]) => {
        Object.entries(models).forEach(([modelName, modelPrice]) => {

            // Do not recommend the model already being used.
            if (
                providerName === workload.provider &&
                modelName === workload.model
            ) {
                return;
            }

            // Respect the selected quality requirement.
            if (
                !allowedTiers.includes(modelPrice.tier) ||
                modelPrice.tier > currentModelPrice.tier
            ) {
                return;
            }

            const calculation = calculateOptimizedModelCost(
                workload,
                modelPrice
            );

            // Only recommend models that actually reduce cost.
            if (calculation.costAfterBatch < currentOptimized.costAfterBatch) {
                candidates.push({
                    provider: providerName,
                    model: modelName,
                    tier: modelPrice.tier,
                    monthlyCost: calculation.costAfterBatch,
                    monthlySavings:
                        currentOptimized.costAfterBatch -
                        calculation.costAfterBatch,
                    calculation,
                });
            }
        });
    });

    // Cheapest option first; return a maximum of three.
    return candidates
        .sort((a, b) => a.monthlyCost - b.monthlyCost)
        .slice(0, 3);
}

// Calculate one workload.
export function calculateWorkload(
    workload,
    useCommittedCapacity = false
) {
    const modelPrice = pricing[workload.provider]?.[workload.model];

    if (!modelPrice) {
        throw new Error(
            `No pricing found for ${workload.provider} - ${workload.model}`
        );
    }

    const currentOptimized = calculateOptimizedModelCost(
        workload,
        modelPrice
    );

    const topAlternatives = findTopAlternatives(workload);

    const bestAlternative = topAlternatives[0];

    const selectedModel = bestAlternative
        ? bestAlternative.model
        : workload.model;

    const selectedProvider = bestAlternative
        ? bestAlternative.provider
        : workload.provider;

    const selectedCalculation = bestAlternative
        ? bestAlternative.calculation
        : currentOptimized;

    // Savings from changing the model, after caching and batching.
    const modelDowngradeSavings =
        currentOptimized.costAfterBatch -
        selectedCalculation.costAfterBatch;

    // Apply committed capacity discount last.

    const committedCapacitySavings = useCommittedCapacity
        ? selectedCalculation.costAfterBatch *
        optimizationSettings.committedCapacityDiscount
        : 0;

    const optimizedCost =
        selectedCalculation.costAfterBatch -
        committedCapacitySavings;

    const totalSavings =
        currentOptimized.totalCost - optimizedCost;


    return {
        id: workload.id,
        provider: workload.provider,
        originalModel: workload.model,

        // Recommended model information
        recommendedModel: selectedModel,
        recommendedProvider: selectedProvider,

        // Top 3 alternative recommendations
        topAlternatives,

        // Cost information
        currentCost: currentOptimized.totalCost,
        optimizedCost,

        // Savings breakdown
        cacheSavings: currentOptimized.cacheSavings,
        batchSavings: currentOptimized.batchSavings,
        modelDowngradeSavings: Math.max(0, modelDowngradeSavings),
        committedCapacitySavings,

        totalSavings: Math.max(0, totalSavings),

        totalInputTokens: currentOptimized.totalInputTokens,
        totalOutputTokens: currentOptimized.totalOutputTokens,
    };

}

// Calculate the complete portfolio.
export function calculatePortfolio(
    workloads,
    useCommittedCapacity = false
) {
    const results = workloads.map((workload) =>
        calculateWorkload(workload, useCommittedCapacity)
    );

    const totals = results.reduce(
        (acc, result) => {
            acc.currentCost += result.currentCost;
            acc.optimizedCost += result.optimizedCost;
            acc.cacheSavings += result.cacheSavings;
            acc.batchSavings += result.batchSavings;
            acc.modelDowngradeSavings += result.modelDowngradeSavings;
            acc.committedCapacitySavings += result.committedCapacitySavings;

            return acc;
        },
        {
            currentCost: 0,
            optimizedCost: 0,
            cacheSavings: 0,
            batchSavings: 0,
            modelDowngradeSavings: 0,
            committedCapacitySavings: 0,
        }
    );

    const totalSavings = Math.max(
        0,
        totals.currentCost - totals.optimizedCost
    );

    return {
        ...totals,
        totalSavings,
        annualSavings: totalSavings * 12,

        savingsPercentage:
            totals.currentCost > 0
                ? (totalSavings / totals.currentCost) * 100
                : 0,

        workloads: results,
    };
}
