package com.martconnect.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data 
public class Wishlist {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;

    @ManyToOne
    @JoinColumn(name = "product_id", referencedColumnName = "id")
    private Product product;
}