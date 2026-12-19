package com.meterline.backend.service;

import com.meterline.backend.dto.IntakeRequest;
import com.meterline.backend.dto.WorkloadDraft;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.server.ResponseStatusException;

import tools.jackson.databind.json.JsonMapper;

import java.util.List;
import java.util.Map;

@Service
public class AIService {

    private final RestClient restClient;
    private final String apiKey;
    private final JsonMapper jsonMapper;
    private final WorkloadValidationService validationService;

    public AIService(
            @Value("${openai.api.key}") String apiKey,
            WorkloadValidationService validationService) {

        this.apiKey = apiKey;
        this.validationService = validationService;

        this.restClient = RestClient.builder()
                .baseUrl("https://api.openai.com/v1")
                .defaultHeader("Authorization", "Bearer " + apiKey)
                .defaultHeader("Content-Type", "application/json")
                .build();

        this.jsonMapper = JsonMapper.builder().build();
    }

    public WorkloadDraft generateWorkload(IntakeRequest request) {

        if (apiKey == null || apiKey.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "OpenAI API key is not configured.");
        }

        Map<String, Object> schema = Map.of(
                "type", "object",
                "properties", Map.of(
                        "provider", Map.of("type", "string"),
                        "model", Map.of("type", "string"),
                        "requests", Map.of("type", "string"),
                        "inputTokens", Map.of("type", "string"),
                        "outputTokens", Map.of("type", "string"),
                        "taskType", Map.of("type", "string"),
                        "quality", Map.of("type", "string"),
                        "repeatedPrefix", Map.of("type", "string"),
                        "batchShare", Map.of("type", "string"),
                        "inferredFields", Map.of(
                                "type", "array",
                                "items", Map.of("type", "string"))),
                "required", List.of(
                        "provider",
                        "model",
                        "requests",
                        "inputTokens",
                        "outputTokens",
                        "taskType",
                        "quality",
                        "repeatedPrefix",
                        "batchShare",
                        "inferredFields"),
                "additionalProperties", false);

        Map<String, Object> body = Map.of(
                "model", "gpt-4o-mini",
                "instructions",
                "Convert the user's description into one LLM workload. "
                        + "Use only supported providers and models. "
                        + "Supported providers: OpenAI, Anthropic, Google, "
                        + "Mistral, DeepSeek, Groq. "
                        + "Use model names matching the provider's available tier: "
                        + "GPT flagship/mid-tier/small, "
                        + "Claude flagship/mid-tier/small, "
                        + "Gemini flagship/mid-tier/small, "
                        + "Mistral flagship/mid-tier/small, "
                        + "DeepSeek flagship/mid-tier/small, "
                        + "Llama flagship/mid-tier/small. "
                        + "Supported task types: Chat, Classification / Extraction, "
                        + "Summarisation, Code Generation, RAG / Q&A, "
                        + "Agentic / Multi-step. "
                        + "Supported quality values: Must stay frontier, "
                        + "Good enough is fine, Cheapest that works. "
                        + "Do not invent missing numbers. Use empty strings "
                        + "for unknown numeric values. Mark every assumed "
                        + "or inferred field in inferredFields.",
                "input", request.getDescription(),
                "text", Map.of(
                        "format", Map.of(
                                "type", "json_schema",
                                "name", "workload_draft",
                                "strict", true,
                                "schema", schema)));

        try {

            Map response = restClient.post()
                    .uri("/responses")
                    .body(body)
                    .retrieve()
                    .body(Map.class);

            if (response == null) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_GATEWAY,
                        "OpenAI returned an empty response.");
            }

            String outputText = extractOutputText(response);

            if (outputText == null || outputText.isBlank()) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_GATEWAY,
                        "OpenAI did not return workload data.");
            }

            WorkloadDraft draft = jsonMapper.readValue(
                    outputText,
                    WorkloadDraft.class);

            // Validate AI output before returning it to React.
            validationService.validate(draft);

            return draft;

        } catch (HttpClientErrorException.TooManyRequests ex) {

            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "AI service quota or rate limit reached. "
                            + "Please use manual workload entry or try again later.");

        } catch (HttpClientErrorException.Unauthorized ex) {

            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "OpenAI API authentication failed. Check backend configuration.");

        } catch (HttpClientErrorException ex) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_GATEWAY,
                    "OpenAI rejected the request. Please try again later.");

        } catch (RestClientException ex) {

            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Unable to connect to the AI service.");

        } catch (IllegalArgumentException ex) {

            throw new ResponseStatusException(
                    HttpStatus.UNPROCESSABLE_ENTITY,
                    "AI generated invalid workload data: " + ex.getMessage());

        } catch (ResponseStatusException ex) {

            throw ex;

        } catch (Exception ex) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_GATEWAY,
                    "Unable to process the AI response.");
        }
    }

    private String extractOutputText(Map response) {

        Object output = response.get("output");

        if (!(output instanceof List<?> outputList)) {
            return null;
        }

        for (Object item : outputList) {

            if (!(item instanceof Map<?, ?> itemMap)) {
                continue;
            }

            Object content = itemMap.get("content");

            if (!(content instanceof List<?> contentList)) {
                continue;
            }

            for (Object contentItem : contentList) {

                if (!(contentItem instanceof Map<?, ?> contentMap)) {
                    continue;
                }

                if ("output_text".equals(contentMap.get("type"))) {
                    Object text = contentMap.get("text");

                    if (text instanceof String result) {
                        return result;
                    }
                }
            }
        }

        return null;
    }
}