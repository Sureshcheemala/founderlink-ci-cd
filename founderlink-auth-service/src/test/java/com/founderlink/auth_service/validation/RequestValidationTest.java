package com.founderlink.auth_service.validation;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import org.junit.jupiter.api.Test;
import com.founderlink.auth_service.dto.RegisterRequest;
import com.founderlink.auth_service.dto.LoginRequest;
import com.founderlink.auth_service.dto.RefreshRequest;
import static org.junit.jupiter.api.Assertions.*;

class RequestValidationTest {
    private final Validator validator = Validation.buildDefaultValidatorFactory().getValidator();

    @Test void registrationRejectsInvalidFields() {
        RegisterRequest r = new RegisterRequest();
        r.setName(" "); r.setEmail("bad"); r.setPassword("short"); r.setRole("ROLE_ADMIN");
        assertEquals(4, validator.validate(r).size());
        r.setName("Founder"); r.setEmail("founder@example.com"); r.setPassword("long-password"); r.setRole("ROLE_FOUNDER");
        assertTrue(validator.validate(r).isEmpty());
    }
    @Test void loginAndRefreshRequireCredentials() {
        assertFalse(validator.validate(new LoginRequest()).isEmpty());
        assertFalse(validator.validate(new RefreshRequest()).isEmpty());
    }
}
