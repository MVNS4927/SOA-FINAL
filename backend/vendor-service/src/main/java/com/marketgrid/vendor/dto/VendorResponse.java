package com.marketgrid.vendor.dto;

import com.marketgrid.vendor.model.Vendor;
import com.marketgrid.vendor.model.VendorStatus;

import java.time.LocalDateTime;

public class VendorResponse {

    private Long id;

    private Long userId;

    private String businessName;

    private String description;

    private String businessEmail;

    private String phone;

    private String address;

    private VendorStatus status;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    // ==========================================
    // Constructors
    // ==========================================

    public VendorResponse() {
    }

    public VendorResponse(
            Long id,
            Long userId,
            String businessName,
            String description,
            String businessEmail,
            String phone,
            String address,
            VendorStatus status,
            LocalDateTime createdAt,
            LocalDateTime updatedAt) {

        this.id = id;
        this.userId = userId;
        this.businessName = businessName;
        this.description = description;
        this.businessEmail = businessEmail;
        this.phone = phone;
        this.address = address;
        this.status = status;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    // ==========================================
    // Factory Method
    // ==========================================

    public static VendorResponse from(Vendor vendor) {

        return new VendorResponse(
                vendor.getId(),
                vendor.getUserId(),
                vendor.getBusinessName(),
                vendor.getDescription(),
                vendor.getBusinessEmail(),
                vendor.getPhone(),
                vendor.getAddress(),
                vendor.getStatus(),
                vendor.getCreatedAt(),
                vendor.getUpdatedAt()
        );
    }

    // ==========================================
    // Getters and Setters
    // ==========================================

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getBusinessName() {
        return businessName;
    }

    public void setBusinessName(String businessName) {
        this.businessName = businessName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getBusinessEmail() {
        return businessEmail;
    }

    public void setBusinessEmail(String businessEmail) {
        this.businessEmail = businessEmail;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public VendorStatus getStatus() {
        return status;
    }

    public void setStatus(VendorStatus status) {
        this.status = status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}