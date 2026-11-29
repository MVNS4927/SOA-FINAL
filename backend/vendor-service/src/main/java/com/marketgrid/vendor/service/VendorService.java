package com.marketgrid.vendor.service;

import com.marketgrid.vendor.dto.VendorRegistrationRequest;
import com.marketgrid.vendor.dto.VendorResponse;
import com.marketgrid.vendor.exception.BadRequestException;
import com.marketgrid.vendor.exception.ResourceNotFoundException;
import com.marketgrid.vendor.model.Vendor;
import com.marketgrid.vendor.model.VendorStatus;
import com.marketgrid.vendor.repository.VendorRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class VendorService {

    private final VendorRepository vendorRepository;

    public VendorService(VendorRepository vendorRepository) {
        this.vendorRepository = vendorRepository;
    }

    // =====================================================
    // REGISTER VENDOR
    // =====================================================

    @Transactional
    public VendorResponse register(
            Long userId,
            VendorRegistrationRequest request) {

        if (vendorRepository.existsByUserId(userId)) {

            throw new BadRequestException(
                    "User has already registered a vendor"
            );
        }

        Vendor vendor = new Vendor();

        vendor.setUserId(userId);
        vendor.setBusinessName(request.getBusinessName());
        vendor.setDescription(request.getDescription());
        vendor.setBusinessEmail(request.getBusinessEmail());
        vendor.setPhone(request.getPhone());
        vendor.setAddress(request.getAddress());

        vendor.setStatus(VendorStatus.PENDING);

        vendor.setCreatedAt(LocalDateTime.now());
        vendor.setUpdatedAt(LocalDateTime.now());

        Vendor savedVendor =
                vendorRepository.save(vendor);

        return VendorResponse.from(savedVendor);
    }

    // =====================================================
    // GET CURRENT USER'S VENDOR
    // =====================================================

    @Transactional(readOnly = true)
    public VendorResponse getMyVendor(Long userId) {

        Vendor vendor = vendorRepository
                .findByUserId(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Vendor not found for user: "
                                        + userId
                        )
                );

        return VendorResponse.from(vendor);
    }

    // =====================================================
    // ADMIN - GET ALL VENDORS
    // =====================================================

    @Transactional(readOnly = true)
    public List<VendorResponse> getAllVendors() {

        return vendorRepository.findAll()
                .stream()
                .map(VendorResponse::from)
                .toList();
    }

    // =====================================================
    // ADMIN - GET PENDING VENDORS
    // =====================================================

    @Transactional(readOnly = true)
    public List<VendorResponse> getPendingVendors() {

        return vendorRepository
                .findByStatus(VendorStatus.PENDING)
                .stream()
                .map(VendorResponse::from)
                .toList();
    }

    // =====================================================
    // ADMIN - APPROVE
    // =====================================================

    @Transactional
    public VendorResponse approve(Long vendorId) {

        Vendor vendor = getVendorEntity(vendorId);

        if (vendor.getStatus() == VendorStatus.APPROVED) {

            throw new BadRequestException(
                    "Vendor is already approved"
            );
        }

        vendor.setStatus(VendorStatus.APPROVED);
        vendor.setUpdatedAt(LocalDateTime.now());

        Vendor savedVendor =
                vendorRepository.save(vendor);

        return VendorResponse.from(savedVendor);
    }

    // =====================================================
    // ADMIN - REJECT
    // =====================================================

    @Transactional
    public VendorResponse reject(Long vendorId) {

        Vendor vendor = getVendorEntity(vendorId);

        if (vendor.getStatus() == VendorStatus.REJECTED) {

            throw new BadRequestException(
                    "Vendor is already rejected"
            );
        }

        vendor.setStatus(VendorStatus.REJECTED);
        vendor.setUpdatedAt(LocalDateTime.now());

        Vendor savedVendor =
                vendorRepository.save(vendor);

        return VendorResponse.from(savedVendor);
    }

    // =====================================================
    // GET BY ID
    // =====================================================

    @Transactional(readOnly = true)
    public VendorResponse getById(Long vendorId) {

        Vendor vendor = getVendorEntity(vendorId);

        return VendorResponse.from(vendor);
    }

    // =====================================================
    // PRIVATE HELPER
    // =====================================================

    private Vendor getVendorEntity(Long vendorId) {

        return vendorRepository
                .findById(vendorId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Vendor not found: " + vendorId
                        )
                );
    }
}