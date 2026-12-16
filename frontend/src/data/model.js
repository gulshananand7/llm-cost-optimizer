
export const providers = {
    OpenAI: ["GPT flagship", "GPT mid-tier", "GPT small"],
    Anthropic: ["Claude flagship", "Claude mid-tier", "Claude small"],
    Google: ["Gemini flagship", "Gemini mid-tier", "Gemini small"],
    Mistral: ["Mistral flagship", "Mistral mid-tier", "Mistral small"],
    DeepSeek: ["DeepSeek flagship", "DeepSeek mid-tier", "DeepSeek small"],
    Groq: ["Llama flagship", "Llama mid-tier", "Llama small"],
};

export const taskTypes = [
    "Chat",
    "Classification / Extraction",
    "Summarisation",
    "Code Generation",
    "RAG / Q&A",
    "Agentic / Multi-step",
];

export const qualityRequirements = [
    "Must stay frontier",
    "Good enough is fine",
    "Cheapest that works",
];
