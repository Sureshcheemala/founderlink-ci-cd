package com.capgemini.investment_service.validation;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import org.junit.jupiter.api.Test;
import com.capgemini.investment_service.dto.InvestmentRequest;
import com.capgemini.investment_service.dto.FundingRequest;
import static org.junit.jupiter.api.Assertions.*;

class RequestValidationTest {
    private final Validator validator = Validation.buildDefaultValidatorFactory().getValidator();

    @Test void investmentsRequirePositiveAmountsAndIds() {
        InvestmentRequest r = new InvestmentRequest();
        r.setStartupId(0L); r.setAmount(-1.0);
        assertEquals(2, validator.validate(r).size());
        r.setStartupId(1L); r.setAmount(100.25);
        assertTrue(validator.validate(r).isEmpty());
        FundingRequest f = new FundingRequest();
        f.setStartupId(1L); f.setAmount(0.0); f.setInvestorEmail("invalid");
        assertEquals(2, validator.validate(f).size());
    }
}
