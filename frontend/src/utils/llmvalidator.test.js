
import { describe, it, expect } from "vitest";
import { validateLLMResponse } from "./llmValidator";

describe("LLM Output Validation Tests", () => {

    // Test 9: Valid response
    it("should accept a valid LLM response", () => {
        const response = {
            summary: "Potential cost savings identified.",
            recommendations: [
                "Use a cheaper model",
                "Enable prompt caching",
            ],
            reasoning: "The alternative model has lower pricing.",
        };

        expect(validateLLMResponse(response)).toBe(true);
    });

    // Test 10: Invalid response
    it("should reject an incomplete LLM response", () => {
        const response = {
            summary: "Potential cost savings identified.",
            recommendations: [],
        };

        expect(validateLLMResponse(response)).toBe(false);
    });

});
