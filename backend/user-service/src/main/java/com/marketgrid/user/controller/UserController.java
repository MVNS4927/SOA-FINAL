package com.marketgrid.user.controller;

import com.marketgrid.user.dto.UserDto;
import com.marketgrid.user.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // Current logged-in user (from JWT)
    @GetMapping("/me")
    public ResponseEntity<UserDto> me(Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        return ResponseEntity.ok(userService.getById(userId));
    }

    // INTERNAL endpoint - called by other microservices (order/vendor) via Feign
    @GetMapping("/internal/{id}")
    public ResponseEntity<UserDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(userService.getById(id));
    }

    // INTERNAL existence check
    @GetMapping("/internal/{id}/exists")
    public ResponseEntity<Boolean> exists(@PathVariable Long id) {
        return ResponseEntity.ok(userService.existsById(id));
    }
}