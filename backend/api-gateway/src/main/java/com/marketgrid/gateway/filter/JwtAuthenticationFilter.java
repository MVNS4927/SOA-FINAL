package com.marketgrid.gateway.filter;

import com.marketgrid.common.security.JwtUtil;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import reactor.core.publisher.Mono;

@Component
public class JwtAuthenticationFilter implements GlobalFilter {

    private final JwtUtil jwtUtil;

    public JwtAuthenticationFilter(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @Override
    public Mono<Void> filter(
            ServerWebExchange exchange,
            GatewayFilterChain chain) {

        String path = exchange.getRequest()
                .getURI()
                .getPath();

        /*
         * Public endpoints
         */
        if (isPublicEndpoint(path)) {
            return chain.filter(exchange);
        }

        /*
         * Internal endpoints should not be accessible
         * through the public API Gateway.
         */
        if (path.startsWith("/api/users/internal/")) {
            return unauthorized(exchange);
        }

        /*
         * Read Authorization header
         */
        String authHeader = exchange.getRequest()
                .getHeaders()
                .getFirst(HttpHeaders.AUTHORIZATION);

        /*
         * No Authorization header
         */
        if (authHeader == null ||
                !authHeader.startsWith("Bearer ")) {

            return unauthorized(exchange);
        }

        /*
         * Extract token
         */
        String token = authHeader.substring(7);

        /*
         * Validate token
         */
        if (!jwtUtil.isTokenValid(token)) {
            return unauthorized(exchange);
        }

        /*
         * Extract user information
         */
        Long userId;
        String email;
        String role;

        try {

            userId = jwtUtil.extractUserId(token);
            email = jwtUtil.extractEmail(token);
            role = jwtUtil.extractRole(token);

        } catch (Exception e) {

            return unauthorized(exchange);
        }

        /*
         * Add authenticated user information
         * to downstream request headers.
         */
        ServerWebExchange modifiedExchange =
                exchange.mutate()
                        .request(request -> request
                                .header(
                                        "X-User-Id",
                                        String.valueOf(userId)
                                )
                                .header(
                                        "X-User-Email",
                                        email
                                )
                                .header(
                                        "X-User-Role",
                                        role
                                )
                        )
                        .build();

        return chain.filter(modifiedExchange);
    }

    /**
     * Endpoints that don't require JWT.
     */
    private boolean isPublicEndpoint(String path) {

        return path.equals("/api/auth/login")
                || path.equals("/api/auth/register")
                || path.startsWith("/actuator/");
    }

    /**
     * Return HTTP 401.
     */
    private Mono<Void> unauthorized(
            ServerWebExchange exchange) {

        exchange.getResponse()
                .setStatusCode(HttpStatus.UNAUTHORIZED);

        return exchange.getResponse()
                .setComplete();
    }
}