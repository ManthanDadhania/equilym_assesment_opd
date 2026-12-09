package com.opd.management.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:4200")
public class AuthController {
    @Value("${opd.demo.username}")
    private String username;

    @Value("${opd.demo.password}")
    private String password;

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> request) {
        String submittedUsername = request.getOrDefault("username", "");
        String submittedPassword = request.getOrDefault("password", "");

        if (!username.equals(submittedUsername) || !password.equals(submittedPassword)) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid username or password");
        }

        return Map.of("success", true, "username", username, "message", "Login successful");
    }
}
