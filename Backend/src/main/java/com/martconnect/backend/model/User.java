package com.martconnect.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "users") // Users table will be created in the database
@Data
public class User {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String username;
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    private String password;

    private String role; // CUSTOMER, ADMIN, etc.
}