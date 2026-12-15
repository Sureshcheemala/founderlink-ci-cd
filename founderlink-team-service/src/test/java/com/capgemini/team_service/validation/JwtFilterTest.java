package com.capgemini.team_service.validation;

import com.capgemini.team_service.security.JwtFilter;
import com.capgemini.team_service.security.JwtService;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.MalformedJwtException;
import jakarta.servlet.FilterChain;
import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;
import java.util.List;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class JwtFilterTest {
    @Test void rejectsMalformedTokenWithoutContinuing() throws Exception {
        JwtService jwt = mock(JwtService.class);
        when(jwt.extractAllClaims("bad")).thenThrow(new MalformedJwtException("invalid"));
        MockHttpServletRequest request = new MockHttpServletRequest();
        request.addHeader("Authorization", "Bearer bad");
        MockHttpServletResponse response = new MockHttpServletResponse();
        FilterChain chain = mock(FilterChain.class);
        new JwtFilter(jwt).doFilter(request, response, chain);
        assertEquals(401, response.getStatus());
        verifyNoInteractions(chain);
    }

    @Test void rejectsRefreshTokenWithoutRoles() throws Exception {
        JwtService jwt = mock(JwtService.class);
        Claims claims = Jwts.claims().setSubject("founder@example.com");
        when(jwt.extractAllClaims("refresh")).thenReturn(claims);
        when(jwt.extractRoles("refresh")).thenReturn(List.of());
        MockHttpServletRequest request = new MockHttpServletRequest();
        request.addHeader("Authorization", "Bearer refresh");
        MockHttpServletResponse response = new MockHttpServletResponse();
        FilterChain chain = mock(FilterChain.class);
        new JwtFilter(jwt).doFilter(request, response, chain);
        assertEquals(401, response.getStatus());
        verifyNoInteractions(chain);
    }
}
