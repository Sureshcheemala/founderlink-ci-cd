package com.capgemini.startup_service.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class StartupRequest {
    @NotBlank @Size(max = 100)
    private String name;
    @Size(max = 255)
    private String tagline;
    @NotBlank @Size(max = 255)
    private String description;
    @NotBlank @Size(max = 100)
    private String industry;
    @Size(max = 255)
    private String location;
    @Size(max = 255) @Pattern(regexp = "^(https?://\\S+)?$", message = "Use an HTTP or HTTPS URL")
    private String websiteUrl;
    @Size(max = 255) @Pattern(regexp = "^(https?://\\S+)?$", message = "Use an HTTP or HTTPS URL")
    private String linkedinUrl;
    @Size(max = 255) @Pattern(regexp = "^(https?://\\S+)?$", message = "Use an HTTP or HTTPS URL")
    private String logoUrl;
    @Size(max = 255)
    private String problemStatement;
    @Size(max = 255)
    private String solution;
    @DecimalMin("0") @Digits(integer = 12, fraction = 2)
    private Double fundingGoal;
    @NotBlank @Pattern(regexp = "IDEA|SEED|MVP|GROWTH|SERIES_A", message = "Invalid startup stage")
    private String stage;
    @Positive
    private Integer teamSize;
    @Pattern(regexp = "^(\\d{4}-\\d{2}-\\d{2})?$", message = "Use YYYY-MM-DD")
    private String foundedDate;
}
