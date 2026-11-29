package com.marketgrid.product.repository;

import com.marketgrid.product.model.Product;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ProductRepository extends JpaRepository<Product, Long> {

    List<Product> findByActiveTrue();

    List<Product> findByVendorId(Long vendorId);

    List<Product> findByVendorIdAndActiveTrue(Long vendorId);

    Optional<Product> findByIdAndVendorId(Long id, Long vendorId);
}