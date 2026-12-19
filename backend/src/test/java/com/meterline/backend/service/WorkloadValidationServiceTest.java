
package com.meterline.backend.service;

import com.meterline.backend.dto.WorkloadDraft;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class WorkloadValidationServiceTest {

    private WorkloadValidationService validationService;

    @BeforeEach
    void setUp() {
        validationService = new WorkloadValidationService();
    }

    private WorkloadDraft createValidDraft() {
        WorkloadDraft draft = new WorkloadDraft();

        draft.setProvider("OpenAI");
        draft.setModel("GPT flagship");
        draft.setRequests("100000");
        draft.setInputTokens("1000");
        draft.setOutputTokens("300");
        draft.setTaskType("Chat");
        draft.setQuality("Good enough is fine");
        draft.setRepeatedPrefix("20");
        draft.setBatchShare("30");
        draft.setInferredFields(List.of("quality"));

        return draft;
    }

    @Test
    void shouldAcceptValidWorkload() {
        WorkloadDraft draft = createValidDraft();

        assertDoesNotThrow(() -> validationService.validate(draft));
    }

    @Test
    void shouldRejectInvalidProvider() {
        WorkloadDraft draft = createValidDraft();
        draft.setProvider("UnknownProvider");

        assertThrows(
                IllegalArgumentException.class,
                () -> validationService.validate(draft));
    }

    @Test
    void shouldRejectInvalidModel() {
        WorkloadDraft draft = createValidDraft();
        draft.setModel("Invalid Model");

        assertThrows(
                IllegalArgumentException.class,
                () -> validationService.validate(draft));
    }

    @Test
    void shouldRejectNegativeRequests() {
        WorkloadDraft draft = createValidDraft();
        draft.setRequests("-100");

        assertThrows(
                IllegalArgumentException.class,
                () -> validationService.validate(draft));
    }

    @Test
    void shouldRejectInvalidPercentageAbove100() {
        WorkloadDraft draft = createValidDraft();
        draft.setBatchShare("150");

        assertThrows(
                IllegalArgumentException.class,
                () -> validationService.validate(draft));
    }

    @Test
    void shouldRejectInvalidTaskType() {
        WorkloadDraft draft = createValidDraft();
        draft.setTaskType("Unknown Task");

        assertThrows(
                IllegalArgumentException.class,
                () -> validationService.validate(draft));
    }

    @Test
    void shouldRejectUnknownInferredField() {
        WorkloadDraft draft = createValidDraft();
        draft.setInferredFields(List.of("unknownField"));

        assertThrows(
                IllegalArgumentException.class,
                () -> validationService.validate(draft));
    }

    @Test
    void shouldAcceptValidAIGeneratedWorkload() {
        WorkloadDraft draft = createValidDraft();

        draft.setInferredFields(
                List.of("provider", "model", "quality"));

        assertDoesNotThrow(() -> validationService.validate(draft));
    }

    @Test
    void shouldRejectInvalidAIGeneratedWorkload() {
        WorkloadDraft draft = createValidDraft();

        draft.setProvider("Invalid AI Provider");

        assertThrows(
                IllegalArgumentException.class,
                () -> validationService.validate(draft));
    }
}
