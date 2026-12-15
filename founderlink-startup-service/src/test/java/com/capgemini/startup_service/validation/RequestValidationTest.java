package com.capgemini.startup_service.validation;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import org.junit.jupiter.api.Test;
import com.capgemini.startup_service.dto.StartupRequest;
import static org.junit.jupiter.api.Assertions.*;

class RequestValidationTest {
    private final Validator validator = Validation.buildDefaultValidatorFactory().getValidator();

    @Test void startupChecksStageAndFunding() {
        StartupRequest r = new StartupRequest();
        r.setName("Venture"); r.setDescription("Summary"); r.setIndustry("Tech"); r.setStage("SEED");
        r.setFundingGoal(-1.0);
        assertFalse(validator.validate(r).isEmpty());
        r.setFundingGoal(100.25);
        assertTrue(validator.validate(r).isEmpty());
        r.setStage("unknown"); r.setWebsiteUrl("javascript:alert(1)");
        assertEquals(2, validator.validate(r).size());
    }
}
