package com.marketgrid.product.service;

import com.marketgrid.product.dto.ProductRequest;
import com.marketgrid.product.dto.ProductResponse;
import com.marketgrid.product.exception.BadRequestException;
import com.marketgrid.product.exception.ResourceNotFoundException;
import com.marketgrid.product.feign.VendorClient;
import com.marketgrid.product.feign.VendorResponse;
import com.marketgrid.product.model.Product;
import com.marketgrid.product.repository.ProductRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final VendorClient vendorClient;

    public ProductService(ProductRepository productRepository,
                          VendorClient vendorClient) {
        this.productRepository = productRepository;
        this.vendorClient = vendorClient;
    }

    @Transactional
    public ProductResponse createProduct(Long userId,
                                         ProductRequest request) {

        VendorResponse vendor = getApprovedVendor(userId);

        Product product = new Product();

        product.setVendorId(vendor.getId());
        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setStock(request.getStock());
        product.setCategory(request.getCategory());
        product.setImageUrl(request.getImageUrl());
        product.setActive(true);

        LocalDateTime now = LocalDateTime.now();

        product.setCreatedAt(now);
        product.setUpdatedAt(now);

        Product savedProduct = productRepository.save(product);

        return ProductResponse.from(savedProduct);
    }

    @Transactional(readOnly = true)
    public List<ProductResponse> getAllProducts() {

        return productRepository.findByActiveTrue()
                .stream()
                .map(ProductResponse::from)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public ProductResponse getProductById(Long productId) {

        Product product = productRepository.findById(productId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Product not found with id: " + productId
                        )
                );

        if (!product.getActive()) {
            throw new ResourceNotFoundException(
                    "Product not found with id: " + productId
            );
        }

        return ProductResponse.from(product);
    }

    @Transactional(readOnly = true)
    public List<ProductResponse> getProductsByVendor(Long vendorId) {

        return productRepository
                .findByVendorIdAndActiveTrue(vendorId)
                .stream()
                .map(ProductResponse::from)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<ProductResponse> getMyProducts(Long userId) {

        VendorResponse vendor = getApprovedVendor(userId);

        return productRepository
                .findByVendorId(vendor.getId())
                .stream()
                .map(ProductResponse::from)
                .collect(Collectors.toList());
    }

    @Transactional
    public ProductResponse updateProduct(Long userId,
                                         Long productId,
                                         ProductRequest request) {

        VendorResponse vendor = getApprovedVendor(userId);

        Product product = productRepository
                .findByIdAndVendorId(productId, vendor.getId())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Product not found or does not belong to your vendor account"
                        )
                );

        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setStock(request.getStock());
        product.setCategory(request.getCategory());
        product.setImageUrl(request.getImageUrl());
        product.setUpdatedAt(LocalDateTime.now());

        Product updatedProduct = productRepository.save(product);

        return ProductResponse.from(updatedProduct);
    }

    @Transactional
    public void deleteProduct(Long userId, Long productId) {

        VendorResponse vendor = getApprovedVendor(userId);

        Product product = productRepository
                .findByIdAndVendorId(productId, vendor.getId())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Product not found or does not belong to your vendor account"
                        )
                );

        product.setActive(false);
        product.setUpdatedAt(LocalDateTime.now());

        productRepository.save(product);
    }

    private VendorResponse getApprovedVendor(Long userId) {

        VendorResponse vendor;

        try {
            vendor = vendorClient.getVendorByUserId(userId);
        } catch (Exception ex) {
            throw new BadRequestException(
                    "Unable to verify vendor account"
            );
        }

        if (vendor == null) {
            throw new BadRequestException(
                    "You are not registered as a vendor"
            );
        }

        if (!"APPROVED".equals(vendor.getStatus())) {
            throw new BadRequestException(
                    "Vendor account is not approved"
            );
        }

        return vendor;
    }
    
    @Transactional
    public ProductResponse reserveStock(
            Long productId,
            Integer quantity) {

        Product product = productRepository
                .findById(productId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Product not found with id: "
                                        + productId
                        )
                );

        if (!product.getActive()) {
            throw new BadRequestException(
                    "Product is not active"
            );
        }

        if (quantity == null || quantity <= 0) {
            throw new BadRequestException(
                    "Quantity must be greater than zero"
            );
        }

        if (product.getStock() < quantity) {
            throw new BadRequestException(
                    "Insufficient stock"
            );
        }

        product.setStock(
                product.getStock() - quantity
        );

        product.setUpdatedAt(
                java.time.LocalDateTime.now()
        );

        Product savedProduct =
                productRepository.save(product);

        return ProductResponse.from(savedProduct);
    }
}