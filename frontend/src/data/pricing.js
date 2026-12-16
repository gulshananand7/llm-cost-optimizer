
export const pricing = {
    OpenAI: {
        "GPT flagship": {
            input: 10,
            output: 30,
            cachedInput: 1,
            tier: 3,
        },
        "GPT mid-tier": {
            input: 2,
            output: 8,
            cachedInput: 0.2,
            tier: 2,
        },
        "GPT small": {
            input: 0.2,
            output: 0.8,
            cachedInput: 0.02,
            tier: 1,
        },
    },

    Anthropic: {
        "Claude flagship": {
            input: 15,
            output: 75,
            cachedInput: 1.5,
            tier: 3,
        },
        "Claude mid-tier": {
            input: 3,
            output: 15,
            cachedInput: 0.3,
            tier: 2,
        },
        "Claude small": {
            input: 0.8,
            output: 4,
            cachedInput: 0.08,
            tier: 1,
        },
    },

    Google: {
        "Gemini flagship": {
            input: 5,
            output: 20,
            cachedInput: 0.5,
            tier: 3,
        },
        "Gemini mid-tier": {
            input: 1.25,
            output: 5,
            cachedInput: 0.125,
            tier: 2,
        },
        "Gemini small": {
            input: 0.1,
            output: 0.4,
            cachedInput: 0.01,
            tier: 1,
        },
    },

    Mistral: {
        "Mistral flagship": {
            input: 2,
            output: 6,
            cachedInput: 0.2,
            tier: 3,
        },
        "Mistral mid-tier": {
            input: 0.7,
            output: 2.1,
            cachedInput: 0.07,
            tier: 2,
        },
        "Mistral small": {
            input: 0.15,
            output: 0.6,
            cachedInput: 0.015,
            tier: 1,
        },
    },

    DeepSeek: {
        "DeepSeek flagship": {
            input: 0.66,
            output: 1.98,
            cachedInput: 0.022,
            tier: 3,
        },
        "DeepSeek mid-tier": {
            input: 0.3,
            output: 1.2,
            cachedInput: 0.007,
            tier: 2,
        },
        "DeepSeek small": {
            input: 0.15,
            output: 0.6,
            cachedInput: 0.003,
            tier: 1,
        },
    },

    Groq: {
        "Llama flagship": {
            input: 0.33,
            output: 0.71,
            cachedInput: 0.17,
            tier: 3,
        },
        "Llama mid-tier": {
            input: 0.15,
            output: 0.6,
            cachedInput: 0.09,
            tier: 2,
        },
        "Llama small": {
            input: 0.075,
            output: 0.3,
            cachedInput: 0.045,
            tier: 1,
        },
    },
};

// Demo assumptions, not provider-wide guarantees.
export const optimizationSettings = {
    batchDiscount: 0.5,
    committedCapacityDiscount: 0.2,
};
