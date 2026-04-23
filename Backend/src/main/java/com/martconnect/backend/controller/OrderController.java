package com.martconnect.backend.controller;

import com.martconnect.backend.model.Order;
import com.martconnect.backend.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin("http://localhost:3000")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    // 1. To place order
    @PostMapping("/place")
    public ResponseEntity<Order> placeOrder(@RequestBody Order order) {
        System.out.println("DEBUG: Address: " + order.getAddress());
        System.out.println("DEBUG: Phone: " + order.getPhone());
        order.setOrderDate(LocalDateTime.now());
        order.setStatus("PLACED");
        return ResponseEntity.ok(orderRepository.save(order));
    }

    // 2. To see orders of a user
    @GetMapping("/user/{userId}")
    public List<Order> getUserOrders(@PathVariable Long userId) {
        return orderRepository.findAllByUserId(userId);
    }

    // 3. Cancel order option for user
    @PutMapping("/cancel/{orderId}")
    public ResponseEntity<?> cancelOrder(@PathVariable Long orderId) {
        return orderRepository.findById(orderId).map(order -> {
            if ("PLACED".equalsIgnoreCase(order.getStatus())) {
                order.setStatus("CANCELLED");
                orderRepository.save(order);
                return ResponseEntity.ok("Order Cancelled Successfully!");
            }
            return ResponseEntity.badRequest().body("Order cannot be cancelled. Current Status: " + order.getStatus());
        }).orElse(ResponseEntity.notFound().build());
    }

    // --- 🛠️ ADMIN: Order Status Update
    @PutMapping("/update-status/{id}")
    public ResponseEntity<?> updateOrderStatus(@PathVariable Long id, @RequestBody Map<String, String> request) {
        String newStatus = request.get("status");
        return orderRepository.findById(id).map(order -> {
            order.setStatus(newStatus);
            orderRepository.save(order);
            return ResponseEntity.ok("Order status successfully updated to: " + newStatus);
        }).orElse(ResponseEntity.notFound().build());
    }

    // --- 📊 ADMIN: To see all orders (Merged) ---
    @GetMapping("/all")
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }
}