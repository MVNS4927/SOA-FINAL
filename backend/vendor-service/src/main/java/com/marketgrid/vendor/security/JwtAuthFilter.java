package com.marketgrid.vendor.security;

import com.marketgrid.common.security.JwtUtil;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

@Component
public class JwtAuthFilter extends OncePerRequestFilter {

    private final JwtUtil jwtUtil;

    public JwtAuthFilter(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {

        String authHeader =
                request.getHeader("Authorization");

        if (authHeader != null &&
                authHeader.startsWith("Bearer ") &&
                SecurityContextHolder.getContext()
                        .getAuthentication() == null) {

            String token = authHeader.substring(7);

            if (jwtUtil.isTokenValid(token)) {

                try {

                    Long userId =
                            jwtUtil.extractUserId(token);

                    String role =
                            jwtUtil.extractRole(token);

                    var authority =
                            new SimpleGrantedAuthority(
                                    "ROLE_" + role
                            );

                    var authentication =
                            new UsernamePasswordAuthenticationToken(
                                    userId,
                                    null,
                                    List.of(authority)
                            );

                    SecurityContextHolder
                            .getContext()
                            .setAuthentication(authentication);

                } catch (Exception ignored) {
                    // Invalid token - request will be rejected
                    // by SecurityConfig.
                }
            }
        }

        filterChain.doFilter(request, response);
    }
}