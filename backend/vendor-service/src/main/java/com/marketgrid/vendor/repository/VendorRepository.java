package com.marketgrid.vendor.repository;

import com.marketgrid.vendor.model.Vendor;
import com.marketgrid.vendor.model.VendorStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface VendorRepository extends JpaRepository<Vendor, Long> {

    Optional<Vendor> findByUserId(Long userId);

    boolean existsByUserId(Long userId);

    List<Vendor> findByStatus(VendorStatus status);

}