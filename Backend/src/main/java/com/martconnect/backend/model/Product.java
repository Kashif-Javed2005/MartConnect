package com.martconnect.backend.model; 

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "products")
@Data // Lombok automatically generates getters/setters 
public class Product {
    
    // Primary Key should always be ID and auto-generated
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    private Integer price;
    private Integer stock;
    private String category;

    // Image is considered LONGTEXT because it can be a base64 string which can be very long.
    // Par ise @Id kabhi mat banana
    @Column(columnDefinition = "LONGTEXT")
    private String image;
}