package com.capgemini.user_service.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class UserProfileRequest {
    @NotBlank @Size(max = 100)
    private String name;
    @Size(max = 255)
    private String headline;
    @Size(max = 255)
    private String location;
    @Size(max = 255)
    private String bio;
    @Size(max = 255)
    private String skills;
    @Size(max = 255)
    private String experience;
    @Size(max = 255) @Pattern(regexp = "^(https?://\\S+)?$", message = "Use an HTTP or HTTPS URL")
    private String linkedinUrl;
    @Size(max = 255) @Pattern(regexp = "^(https?://\\S+)?$", message = "Use an HTTP or HTTPS URL")
    private String avatarUrl;
    @Size(max = 255)
    private String portfolioLinks;
}
