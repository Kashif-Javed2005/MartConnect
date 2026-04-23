package com.martconnect.backend.repository;

import com.martconnect.backend.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    // This method will allow us to fetch all orders for a specific user, which is essential for the Order History feature. 
    List<Order> findAllByUserId(Long userId);
}