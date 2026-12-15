package com.capgemini.user_service.validation;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import org.junit.jupiter.api.Test;
import com.capgemini.user_service.dto.UserProfileRequest;
import static org.junit.jupiter.api.Assertions.*;

class RequestValidationTest {
    private final Validator validator = Validation.buildDefaultValidatorFactory().getValidator();

    @Test void profileRequiresNameAndSafeUrl() {
        UserProfileRequest r = new UserProfileRequest();
        r.setName("Jane"); r.setAvatarUrl("javascript:alert(1)");
        assertEquals(1, validator.validate(r).size());
        r.setAvatarUrl("https://example.com/avatar.png");
        assertTrue(validator.validate(r).isEmpty());
    }
}
