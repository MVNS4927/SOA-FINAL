package com.marketgrid.vendor.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class VendorRegistrationRequest {

    @NotBlank(message = "Business name is required")
    @Size(
            max = 150,
            message = "Business name cannot exceed 150 characters"
    )
    private String businessName;

    @Size(
            max = 1000,
            message = "Description cannot exceed 1000 characters"
    )
    private String description;

    @NotBlank(message = "Business email is required")
    @Email(message = "Invalid business email")
    private String businessEmail;

    @Size(
            max = 20,
            message = "Phone cannot exceed 20 characters"
    )
    private String phone;

    @Size(
            max = 500,
            message = "Address cannot exceed 500 characters"
    )
    private String address;

    // ==========================================
    // Constructors
    // ==========================================

    public VendorRegistrationRequest() {
    }

    public VendorRegistrationRequest(
            String businessName,
            String description,
            String businessEmail,
            String phone,
            String address) {

        this.businessName = businessName;
        this.description = description;
        this.businessEmail = businessEmail;
        this.phone = phone;
        this.address = address;
    }

    // ==========================================
    // Getters and Setters
    // ==========================================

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
}