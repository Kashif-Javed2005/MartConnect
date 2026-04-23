package com.martconnect.backend.controller;

import com.martconnect.backend.model.User;
import com.martconnect.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@CrossOrigin("http://localhost:3000")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody User user) {
        Optional<User> dbUser = userRepository.findByUsername(user.getUsername());
        if (dbUser.isPresent() && dbUser.get().getPassword().equals(user.getPassword())) {
            return ResponseEntity.ok(dbUser.get());
        }
        return ResponseEntity.status(401).body("Invalid Username or Password");
    }

    @PostMapping("/signup")
    public User signupUser(@RequestBody User user) {
        return userRepository.save(user);
    }

    //  RESET PASSWORD CODE START 
    @PutMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> request) {
        String username = request.get("username");
        String newPassword = request.get("password");

        if (username == null || newPassword == null) {
            return ResponseEntity.badRequest().body("Username and Password are required! ❌");
        }

        Optional<User> userData = userRepository.findByUsername(username);

        if (userData.isPresent()) {
            User user = userData.get();
            user.setPassword(newPassword); 
            userRepository.save(user);
            return ResponseEntity.ok("Password updated successfully! ✅");
        } else {
            return ResponseEntity.badRequest().body("User not found with username: " + username + " ❌");
        }
    }
    
}