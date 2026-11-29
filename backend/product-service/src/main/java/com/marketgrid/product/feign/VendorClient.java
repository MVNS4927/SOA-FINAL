package com.marketgrid.product.feign;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "vendor-service")
public interface VendorClient {

    @GetMapping("/api/vendors/internal/user/{userId}")
    VendorResponse getVendorByUserId(
            @PathVariable("userId") Long userId
    );
}