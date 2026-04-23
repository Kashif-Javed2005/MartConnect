package com.martconnect.backend.controller;

import com.martconnect.backend.model.Wishlist;
import com.martconnect.backend.repository.WishlistRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
@CrossOrigin("http://localhost:3000")
public class WishlistController {

    @Autowired
    private WishlistRepository wishlistRepository;

    @PostMapping("/add")
    public Wishlist addToWishlist(@RequestBody Wishlist wishlist) {
        return wishlistRepository.save(wishlist);
    }

    @GetMapping("/{userId}")
    public List<Wishlist> getWishlist(@PathVariable Long userId) {
        return wishlistRepository.findByUserId(userId);
    }

    @DeleteMapping("/remove/{userId}/{productId}")
    public void removeFromWishlist(@PathVariable Long userId, @PathVariable Long productId) {
        wishlistRepository.deleteByUserIdAndProductId(userId, productId);
    }
}