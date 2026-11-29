package com.marketgrid.order.feign;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

@FeignClient(name = "product-service")
public interface ProductClient {

    @GetMapping("/api/products/internal/{productId}")
    ProductResponse getProduct(
            @PathVariable("productId") Long productId
    );

    @PutMapping("/api/products/internal/{productId}/reserve")
    ProductResponse reserveStock(
            @PathVariable("productId") Long productId,
            @RequestBody StockReservationRequest request
    );
}