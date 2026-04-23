package com.martconnect.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Data
public class Review {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long productId;
    private String username;
    private String comment;
    private int rating; // 1 to 5 stars
    private LocalDateTime date = LocalDateTime.now();
}