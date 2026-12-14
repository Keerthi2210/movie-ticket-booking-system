
package com.example.movieticket.controller;

import com.example.movieticket.User;
import com.example.movieticket.RegisterRequest;
import com.example.movieticket.LoginRequest;
import com.example.movieticket.service.UserService;

import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // Registration API
    @PostMapping("/register")
    public Map<String, Object> register(@RequestBody RegisterRequest request) {

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());

        User savedUser = userService.registerUser(user);

        return Map.of(
            "id", savedUser.getId(),
            "name", savedUser.getName(),
            "email", savedUser.getEmail(),
            "message", "Registration successful"
        );
    }

    // Login API
    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody LoginRequest request) {

        User user = userService.loginUser(
            request.getEmail(),
            request.getPassword()
        );

        return Map.of(
            "id", user.getId(),
            "name", user.getName(),
            "email", user.getEmail(),
            "message", "Login successful"
        );
    }
}
