package com.example.Anonymousconfession.service;

import com.example.Anonymousconfession.dto.AuthRequest;
import com.example.Anonymousconfession.dto.AuthResponse;
import com.example.Anonymousconfession.dto.RegisterRequest;
import com.example.Anonymousconfession.model.Role;
import com.example.Anonymousconfession.model.User;
import com.example.Anonymousconfession.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            return new AuthResponse("Username already exists.");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        // ✅ Assign ADMIN role only if username is "admin"
        if (request.getUsername().equalsIgnoreCase("admin")) {
            user.setRole(Role.ADMIN);
        } else {
            user.setRole(Role.USER);
        }

        userRepository.save(user);
        return new AuthResponse("Registered Successfully. Login using Basic Auth");
    }

    public AuthResponse login(AuthRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsername(),
                        request.getPassword()
                )
        );
        return new AuthResponse("Login Successful using Basic Auth");
    }
}
