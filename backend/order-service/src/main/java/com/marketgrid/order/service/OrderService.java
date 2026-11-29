package com.marketgrid.order.service;

import com.marketgrid.order.dto.CreateOrderRequest;
import com.marketgrid.order.dto.OrderItemRequest;
import com.marketgrid.order.dto.OrderResponse;
import com.marketgrid.order.exception.BadRequestException;
import com.marketgrid.order.exception.ResourceNotFoundException;
import com.marketgrid.order.feign.ProductClient;
import com.marketgrid.order.feign.ProductResponse;
import com.marketgrid.order.feign.StockReservationRequest;
import com.marketgrid.order.model.Order;
import com.marketgrid.order.model.OrderItem;
import com.marketgrid.order.model.OrderItemStatus;
import com.marketgrid.order.model.OrderStatus;
import com.marketgrid.order.repository.OrderItemRepository;
import com.marketgrid.order.repository.OrderRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final ProductClient productClient;

    public OrderService(
            OrderRepository orderRepository,
            OrderItemRepository orderItemRepository,
            ProductClient productClient) {

        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.productClient = productClient;
    }

    @Transactional
    public OrderResponse createOrder(
            Long userId,
            CreateOrderRequest request) {

        if (request.getItems() == null ||
                request.getItems().isEmpty()) {

            throw new BadRequestException(
                    "Order must contain at least one product"
            );
        }

        Order order = new Order();

        order.setUserId(userId);
        order.setShippingAddress(
                request.getShippingAddress()
        );
        order.setStatus(OrderStatus.PLACED);

        LocalDateTime now = LocalDateTime.now();

        order.setCreatedAt(now);
        order.setUpdatedAt(now);
        order.setTotalAmount(BigDecimal.ZERO);

        List<OrderItem> orderItems = new ArrayList<>();

        BigDecimal total = BigDecimal.ZERO;

        for (OrderItemRequest itemRequest : request.getItems()) {

            ProductResponse product;

            try {
                product = productClient.getProduct(
                        itemRequest.getProductId()
                );
            } catch (Exception ex) {
                throw new BadRequestException(
                        "Unable to retrieve product with id: "
                                + itemRequest.getProductId()
                );
            }

            if (product == null ||
                    product.getActive() == null ||
                    !product.getActive()) {

                throw new BadRequestException(
                        "Product is not available: "
                                + itemRequest.getProductId()
                );
            }

            if (product.getStock() < itemRequest.getQuantity()) {

                throw new BadRequestException(
                        "Insufficient stock for product: "
                                + product.getName()
                );
            }

            try {
                productClient.reserveStock(
                        product.getId(),
                        new StockReservationRequest(
                                itemRequest.getQuantity()
                        )
                );
            } catch (Exception ex) {
                throw new BadRequestException(
                        "Unable to reserve stock for product: "
                                + product.getName()
                );
            }

            BigDecimal subtotal =
                    product.getPrice()
                            .multiply(
                                    BigDecimal.valueOf(
                                            itemRequest.getQuantity()
                                    )
                            );

            OrderItem orderItem = new OrderItem();

            orderItem.setOrder(order);
            orderItem.setProductId(product.getId());
            orderItem.setVendorId(product.getVendorId());
            orderItem.setProductName(product.getName());
            orderItem.setUnitPrice(product.getPrice());
            orderItem.setQuantity(itemRequest.getQuantity());
            orderItem.setSubtotal(subtotal);
            orderItem.setStatus(OrderItemStatus.PLACED);

            orderItems.add(orderItem);

            total = total.add(subtotal);
        }

        order.setTotalAmount(total);
        order.setItems(orderItems);

        Order savedOrder = orderRepository.save(order);

        return OrderResponse.from(savedOrder);
    }

    @Transactional(readOnly = true)
    public List<OrderResponse> getMyOrders(Long userId) {

        return orderRepository
                .findByUserIdOrderByCreatedAtDesc(userId)
                .stream()
                .map(OrderResponse::from)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public OrderResponse getMyOrder(
            Long userId,
            Long orderId) {

        Order order = orderRepository
                .findById(orderId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Order not found with id: "
                                        + orderId
                        )
                );

        if (!order.getUserId().equals(userId)) {

            throw new ResourceNotFoundException(
                    "Order not found with id: " + orderId
            );
        }

        return OrderResponse.from(order);
    }

    @Transactional(readOnly = true)
    public List<OrderItem> getVendorOrderItems(Long vendorId) {

        return orderItemRepository
                .findByVendorIdOrderByIdDesc(vendorId);
    }

    @Transactional
    public OrderResponse updateOrderStatus(
            Long orderId,
            OrderStatus status) {

        Order order = orderRepository
                .findById(orderId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Order not found with id: "
                                        + orderId
                        )
                );

        order.setStatus(status);
        order.setUpdatedAt(LocalDateTime.now());

        for (OrderItem item : order.getItems()) {

            item.setStatus(
                    OrderItemStatus.valueOf(status.name())
            );
        }

        Order updatedOrder =
                orderRepository.save(order);

        return OrderResponse.from(updatedOrder);
    }
}