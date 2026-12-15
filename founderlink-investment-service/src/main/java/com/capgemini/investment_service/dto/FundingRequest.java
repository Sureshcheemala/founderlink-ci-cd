package com.capgemini.investment_service.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class FundingRequest {
    @NotNull @Positive
    private Long startupId;
    @NotBlank @Email @Size(max = 100)
    private String investorEmail;
    @NotNull @DecimalMin(value = "0", inclusive = false) @Digits(integer = 12, fraction = 2)
    private Double amount;
}
