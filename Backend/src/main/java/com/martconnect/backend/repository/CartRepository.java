package com.martconnect.backend.repository;

import com.martconnect.backend.model.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CartRepository extends JpaRepository<CartItem, Long> {
    void deleteByUserId(Long userId); // Important for clearing cart after order is placed
}