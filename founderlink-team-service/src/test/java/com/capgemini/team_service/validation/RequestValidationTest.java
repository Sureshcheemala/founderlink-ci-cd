package com.capgemini.team_service.validation;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import org.junit.jupiter.api.Test;
import com.capgemini.team_service.dto.JoinRequestDTO;
import com.capgemini.team_service.dto.TeamInviteRequest;
import static org.junit.jupiter.api.Assertions.*;

class RequestValidationTest {
    private final Validator validator = Validation.buildDefaultValidatorFactory().getValidator();

    @Test void teamRequestsRequireValidIdsAndRoles() {
        assertFalse(validator.validate(new JoinRequestDTO()).isEmpty());
        TeamInviteRequest r = new TeamInviteRequest();
        r.setStartupId(1L); r.setRole("CTO"); r.setUserEmail("bad");
        assertEquals(1, validator.validate(r).size());
        r.setUserEmail("cofounder@example.com");
        assertTrue(validator.validate(r).isEmpty());
    }
}
