package com.capgemini.startup_service.validation;

import com.capgemini.startup_service.controller.StartupController;
import com.capgemini.startup_service.exception.GlobalException;
import com.capgemini.startup_service.service.StartupService;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

class StartupRequestHttpTest {
    private final StartupService service = mock(StartupService.class);
    private final MockMvc mvc = MockMvcBuilders.standaloneSetup(new StartupController(service))
            .setControllerAdvice(new GlobalException()).build();

    @Test void invalidBodyReturnsBadRequestBeforeService() throws Exception {
        mvc.perform(post("/startups").principal(new org.springframework.security.authentication.UsernamePasswordAuthenticationToken("founder@example.com", null))
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"name\":\"Venture\",\"description\":\"Summary\",\"industry\":\"Tech\",\"stage\":\"SEED\",\"fundingGoal\":-1}"))
                .andExpect(status().isBadRequest());
        verifyNoInteractions(service);
    }

    @Test void malformedJsonReturnsBadRequest() throws Exception {
        mvc.perform(post("/startups").contentType(MediaType.APPLICATION_JSON).content("{"))
                .andExpect(status().isBadRequest());
        verifyNoInteractions(service);
    }
}
