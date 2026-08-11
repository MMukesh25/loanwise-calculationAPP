package com.loanwise.controller;

import com.loanwise.entity.User;
import com.loanwise.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // =========================
    // REGISTER
    // =========================

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody User user) {

        if (userRepository.existsByEmail(user.getEmail())) {

            return ResponseEntity
                    .badRequest()
                    .body(Map.of(
                            "message",
                            "Email already registered."
                    ));
        }

        User savedUser = userRepository.save(user);

        return ResponseEntity.ok(savedUser);
    }


    // =========================
    // LOGIN
    // =========================

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(
            @RequestBody Map<String, String> loginData) {

        String email = loginData.get("email");
        String password = loginData.get("password");

        System.out.println("================================");
        System.out.println("LOGIN REQUEST");
        System.out.println("Email: " + email);
        System.out.println("Password: " + password);

        if (email == null || password == null) {

            return ResponseEntity
                    .badRequest()
                    .body(Map.of(
                            "message",
                            "Email and password are required."
                    ));
        }

        email = email.trim();

        User user = userRepository
                .findByEmail(email)
                .orElse(null);

        if (user == null) {

            System.out.println("USER NOT FOUND");

            return ResponseEntity
                    .status(401)
                    .body(Map.of(
                            "message",
                            "Invalid email or password."
                    ));
        }

        System.out.println("Database Email: " + user.getEmail());
        System.out.println("Database Password: " + user.getPassword());

        if (!user.getPassword().equals(password)) {

            System.out.println("PASSWORD DOES NOT MATCH");

            return ResponseEntity
                    .status(401)
                    .body(Map.of(
                            "message",
                            "Invalid email or password."
                    ));
        }

        System.out.println("LOGIN SUCCESS");
        System.out.println("================================");

        return ResponseEntity.ok(
                Map.of(
                        "message", "Login successful",
                        "id", user.getId(),
                        "fullName", user.getFullName(),
                        "email", user.getEmail(),
                        "phone", user.getPhone()
                )
        );
    }
}