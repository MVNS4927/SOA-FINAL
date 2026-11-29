package com.marketgrid.vendor.controller;

import com.marketgrid.vendor.dto.VendorRegistrationRequest;
import com.marketgrid.vendor.dto.VendorResponse;
import com.marketgrid.vendor.service.VendorService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/vendors")
public class VendorController {

    private final VendorService vendorService;

    public VendorController(VendorService vendorService) {
        this.vendorService = vendorService;
    }

    // =====================================================
    // VENDOR REGISTRATION
    // =====================================================

    @PostMapping("/register")
    public ResponseEntity<VendorResponse> register(
            @Valid @RequestBody VendorRegistrationRequest request,
            Authentication authentication) {

        Long userId =
                (Long) authentication.getPrincipal();

        VendorResponse response =
                vendorService.register(userId, request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // =====================================================
    // CURRENT USER'S VENDOR
    // =====================================================

    @GetMapping("/me")
    public ResponseEntity<VendorResponse> me(
            Authentication authentication) {

        Long userId =
                (Long) authentication.getPrincipal();

        return ResponseEntity.ok(
                vendorService.getMyVendor(userId)
        );
    }

    // =====================================================
    // ADMIN - ALL VENDORS
    // =====================================================

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<VendorResponse>> getAll() {

        return ResponseEntity.ok(
                vendorService.getAllVendors()
        );
    }

    // =====================================================
    // ADMIN - PENDING VENDORS
    // =====================================================

    @GetMapping("/pending")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<VendorResponse>> getPending() {

        return ResponseEntity.ok(
                vendorService.getPendingVendors()
        );
    }

    // =====================================================
    // ADMIN - GET VENDOR BY ID
    // =====================================================

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<VendorResponse> getById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                vendorService.getById(id)
        );
    }

    // =====================================================
    // ADMIN - APPROVE
    // =====================================================

    @PutMapping("/{id}/approve")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<VendorResponse> approve(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                vendorService.approve(id)
        );
    }

    // =====================================================
    // ADMIN - REJECT
    // =====================================================

    @PutMapping("/{id}/reject")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<VendorResponse> reject(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                vendorService.reject(id)
        );
    }
    
    @GetMapping("/internal/user/{userId}")
    public ResponseEntity<VendorResponse> getVendorByUserId(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                vendorService.getMyVendor(userId)
        );
    }
}