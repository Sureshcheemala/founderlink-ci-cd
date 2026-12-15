package com.founderlink.auth_service.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Setter @Getter
public class RefreshRequest {
    @NotBlank @Size(max = 4096)
    private String refreshToken;
}
