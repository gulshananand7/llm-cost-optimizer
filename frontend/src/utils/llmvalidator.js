
export function validateLLMResponse(response) {
    if (!response || typeof response !== "object") {
        return false;
    }

    const requiredFields = [
        "summary",
        "recommendations",
        "reasoning",
    ];

    for (const field of requiredFields) {
        if (!(field in response)) {
            return false;
        }
    }

    if (
        typeof response.summary !== "string" ||
        response.summary.trim() === ""
    ) {
        return false;
    }

    if (!Array.isArray(response.recommendations)) {
        return false;
    }

    if (
        typeof response.reasoning !== "string" ||
        response.reasoning.trim() === ""
    ) {
        return false;
    }

    return true;
}
