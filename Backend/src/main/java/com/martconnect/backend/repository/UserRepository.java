package com.martconnect.backend.repository;

import com.martconnect.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    // to find user by username 
    Optional<User> findByUsername(String email);
    Optional<User> findByEmail(String email);

}