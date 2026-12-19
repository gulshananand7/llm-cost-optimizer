package com.meterline.backend.service;

import com.meterline.backend.dto.WorkloadDraft;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.Set;

@Service
public class WorkloadValidationService {

    private static final Map<String, List<String>> PROVIDER_MODELS = Map.of(
            "OpenAI", List.of("GPT flagship", "GPT mid-tier", "GPT small"),
            "Anthropic", List.of("Claude flagship", "Claude mid-tier", "Claude small"),
            "Google", List.of("Gemini flagship", "Gemini mid-tier", "Gemini small"),
            "Mistral", List.of("Mistral flagship", "Mistral mid-tier", "Mistral small"),
            "DeepSeek", List.of("DeepSeek flagship", "DeepSeek mid-tier", "DeepSeek small"),
            "Groq", List.of("Llama flagship", "Llama mid-tier", "Llama small"));

    private static final Set<String> TASK_TYPES = Set.of(
            "Chat",
            "Classification / Extraction",
            "Summarisation",
            "Code Generation",
            "RAG / Q&A",
            "Agentic / Multi-step");

    private static final Set<String> QUALITY_OPTIONS = Set.of(
            "Must stay frontier",
            "Good enough is fine",
            "Cheapest that works");

    private static final Set<String> ALLOWED_INFERRED_FIELDS = Set.of(
            "provider",
            "model",
            "requests",
            "inputTokens",
            "outputTokens",
            "taskType",
            "quality",
            "repeatedPrefix",
            "batchShare");

    public void validate(WorkloadDraft draft) {

        if (draft == null) {
            throw new IllegalArgumentException("AI response is empty.");
        }

        // Validate provider.
        String provider = requireText(draft.getProvider(), "Provider");

        if (!PROVIDER_MODELS.containsKey(provider)) {
            throw new IllegalArgumentException("Unsupported provider: " + provider);
        }

        // Validate model.
        String model = requireText(draft.getModel(), "Model");

        if (!PROVIDER_MODELS.get(provider).contains(model)) {
            throw new IllegalArgumentException(
                    "Invalid model " + model + " for provider " + provider);
        }

        // Validate numeric values.
        validateNumber(draft.getRequests(), "Monthly requests");
        validateNumber(draft.getInputTokens(), "Input tokens");
        validateNumber(draft.getOutputTokens(), "Output tokens");

        // Validate percentages.
        validatePercentage(draft.getRepeatedPrefix(), "Repeated prefix");
        validatePercentage(draft.getBatchShare(), "Batch share");

        // Validate task type.
        String taskType = requireText(draft.getTaskType(), "Task type");

        if (!TASK_TYPES.contains(taskType)) {
            throw new IllegalArgumentException("Unsupported task type: " + taskType);
        }

        // Validate quality.
        String quality = requireText(draft.getQuality(), "Quality");

        if (!QUALITY_OPTIONS.contains(quality)) {
            throw new IllegalArgumentException("Unsupported quality requirement: " + quality);
        }

        // Validate inferred field names.
        if (draft.getInferredFields() != null) {
            for (String field : draft.getInferredFields()) {
                if (!ALLOWED_INFERRED_FIELDS.contains(field)) {
                    throw new IllegalArgumentException(
                            "Unknown inferred field: " + field);
                }
            }
        }
    }

    private String requireText(String value, String fieldName) {
        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException(
                    fieldName + " is required.");
        }

        return value.trim();
    }

    private void validateNumber(String value, String fieldName) {

        // Allow empty values when AI cannot extract the number.
        if (value == null || value.isBlank()) {
            return;
        }

        try {
            BigDecimal number = new BigDecimal(value.trim());

            if (number.signum() < 0) {
                throw new IllegalArgumentException(
                        fieldName + " cannot be negative.");
            }

        } catch (NumberFormatException exception) {
            throw new IllegalArgumentException(
                    fieldName + " must be a valid number.");
        }
    }

    private void validatePercentage(String value, String fieldName) {

        // Allow unknown percentages to be reviewed by the user.
        if (value == null || value.isBlank()) {
            return;
        }

        validateNumber(value, fieldName);

        BigDecimal number = new BigDecimal(value.trim());

        if (number.compareTo(BigDecimal.ZERO) < 0 ||
                number.compareTo(BigDecimal.valueOf(100)) > 0) {

            throw new IllegalArgumentException(
                    fieldName + " must be between 0 and 100.");
        }
    }

}