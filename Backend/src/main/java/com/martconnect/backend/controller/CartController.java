package com.martconnect.backend.controller;

import com.martconnect.backend.model.CartItem;
import com.martconnect.backend.model.Product;
import com.martconnect.backend.repository.CartRepository;
import com.martconnect.backend.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.transaction.annotation.Transactional; 

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "http://localhost:3000")
public class CartController {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private ProductRepository productRepository;

    // 1. Add to Cart Logic
    @PostMapping("/add")
    public ResponseEntity<?> addToCart(@RequestBody java.util.Map<String, Long> request) {
        Long productId = request.get("productId");

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        Optional<CartItem> existingItem = cartRepository.findAll().stream()
                .filter(item -> item.getProduct().getId().equals(productId))
                .findFirst();

        if (existingItem.isPresent()) {
            CartItem item = existingItem.get();
            item.setQuantity(item.getQuantity() + 1);
            cartRepository.save(item);
            return ResponseEntity.ok("Quantity updated in cart");
        } else {
            CartItem cartItem = new CartItem();
            cartItem.setProduct(product);
            cartItem.setQuantity(1);
            cartRepository.save(cartItem);
            return ResponseEntity.ok("Item added to cart successfully");
        }
    }

    // 2. To manage cart items (get all items in cart)
    @GetMapping("/all")
    public List<CartItem> getCart() {
        return cartRepository.findAll();
    }

    // 3. To remove item from cart
    @DeleteMapping("/remove/{id}")
    public ResponseEntity<?> removeFromCart(@PathVariable Long id) {
        cartRepository.deleteById(id);
        return ResponseEntity.ok("Item removed");
    }

    // 4. To update quantity of a cart item
    @PutMapping("/update/{id}/{quantity}")
    public ResponseEntity<?> updateQuantity(@PathVariable Long id, @PathVariable int quantity) {
        Optional<CartItem> item = cartRepository.findById(id);
        if (item.isPresent()) {
            CartItem cartItem = item.get();
            cartItem.setQuantity(quantity);
            cartRepository.save(cartItem);
            return ResponseEntity.ok("Quantity updated");
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Item not found");
    }

    
    @Transactional // Transaction is important to ensure all deletions happen together
    @DeleteMapping("/clear/{userId}")
    public ResponseEntity<?> clearCart(@PathVariable Long userId) {
        try {
            // Note: DeletebyUserId method should be defined in CartRepository to delete all cart items for a specific user
            cartRepository.deleteByUserId(userId);
            return ResponseEntity.ok("Cart cleared successfully for user: " + userId);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error clearing cart: " + e.getMessage());
        }
    }
}