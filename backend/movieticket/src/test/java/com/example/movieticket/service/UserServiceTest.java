package com.example.movieticket.service;

import com.example.movieticket.User;
import com.example.movieticket.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

class UserServiceTest {

    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    @Test
    void registrationStoresHashedPassword() {
        UserRepository repository = mock(UserRepository.class);
        when(repository.existsByEmail("movie@example.com")).thenReturn(false);
        when(repository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));
        UserService service = new UserService(repository);

        User user = new User();
        user.setName("Movie Fan");
        user.setEmail("movie@example.com");
        user.setPassword("secret123");
        User registered = service.registerUser(user);

        assertNotEquals("secret123", registered.getPassword());
        assertTrue(passwordEncoder.matches("secret123", registered.getPassword()));
    }

    @Test
    void loginAcceptsHashedPasswords() {
        UserRepository repository = mock(UserRepository.class);
        User user = new User();
        user.setEmail("movie@example.com");
        user.setPassword(passwordEncoder.encode("secret123"));
        when(repository.findByEmail("movie@example.com")).thenReturn(Optional.of(user));
        UserService service = new UserService(repository);

        service.loginUser("movie@example.com", "secret123");

        assertThrows(RuntimeException.class, () -> service.loginUser("movie@example.com", "wrong"));
    }

    @Test
    void loginMigratesLegacyPlaintextPasswords() {
        UserRepository repository = mock(UserRepository.class);
        User user = new User();
        user.setEmail("movie@example.com");
        user.setPassword("secret123");
        when(repository.findByEmail("movie@example.com")).thenReturn(Optional.of(user));
        when(repository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));
        UserService service = new UserService(repository);

        service.loginUser("movie@example.com", "secret123");

        assertNotEquals("secret123", user.getPassword());
        assertTrue(passwordEncoder.matches("secret123", user.getPassword()));
        assertThrows(RuntimeException.class, () -> service.loginUser("movie@example.com", "wrong"));
    }
}
