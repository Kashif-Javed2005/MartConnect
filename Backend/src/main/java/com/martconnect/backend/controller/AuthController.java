package com.martconnect.backend.controller;

import com.martconnect.backend.model.User;
import com.martconnect.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000") // For React frontend
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    // 1. SIGNUP API
    @PostMapping("/signup")
    public String registerUser(@RequestBody User user) {
        if(userRepository.findByEmail(user.getEmail()).isPresent()) {
            return "Email already exists!";
        }
        userRepository.save(user);
        return "User registered successfully!";
    }

    // 2. LOGIN API
    @PostMapping("/login")
public ResponseEntity<?> loginUser(@RequestBody User loginData) {
    Optional<User> user = userRepository.findByEmail(loginData.getEmail());
    
    if (user.isPresent() && user.get().getPassword().equals(loginData.getPassword())) {
        // Not only String, should return user details as well for frontend to use (like name, email, etc.)
        return ResponseEntity.ok(user.get()); 
    }
    
    // Unauthorized status with message if login fails
    return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid email or password!");
}

    // 3. FORGOT PASSWORD API
    @PutMapping("/forgot-password")
    public String forgotPassword(@RequestParam String email, @RequestParam String newPassword) {
        Optional<User> userOptional = userRepository.findByEmail(email);
        if (userOptional.isPresent()) {
            User user = userOptional.get();
            user.setPassword(newPassword);
            userRepository.save(user);
            return "Password updated successfully!";
        }
        return "User not found with this email!";
    }
}