
package com.meterline.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class IntakeRequest {

    @NotBlank(message = "Description cannot be empty")
    @Size(max = 4000, message = "Description is too long")
    private String description;

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
