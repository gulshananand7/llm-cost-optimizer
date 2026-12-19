
package com.meterline.backend.controller;

import com.meterline.backend.dto.IntakeRequest;
import com.meterline.backend.dto.WorkloadDraft;
import com.meterline.backend.service.AIService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin
@RestController
@RequestMapping("/api/ai")
public class AIController {

    private final AIService aiService;

    public AIController(AIService aiService) {
        this.aiService = aiService;
    }

    @PostMapping("/intake")
    public ResponseEntity<WorkloadDraft> generateWorkload(
            @Valid @RequestBody IntakeRequest request) {

        System.out.println("AI INTAKE ENDPOINT CALLED");
        System.out.println("Description: " + request.getDescription());
        WorkloadDraft result = aiService.generateWorkload(request);
        System.out.println("AI RESPONSE RECEIVED");
        return ResponseEntity.ok(result);
    }
}
