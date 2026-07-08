package com.JobApplicationTracker.jobtrackerbackend.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.JobApplicationTracker.jobtrackerbackend.security.JwtService;

import com.JobApplicationTracker.jobtrackerbackend.dto.LoginRequest;
import com.JobApplicationTracker.jobtrackerbackend.dto.LoginResponse;
import com.JobApplicationTracker.jobtrackerbackend.dto.RegisterRequest;
import com.JobApplicationTracker.jobtrackerbackend.entity.Role;
import com.JobApplicationTracker.jobtrackerbackend.entity.User;
import com.JobApplicationTracker.jobtrackerbackend.repositories.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthService {

   private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public User register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword())) // BCrypt later
                .role(Role.USER)
                .build();

        return userRepository.save(user);
    }

    public LoginResponse login(LoginRequest request) {

    User user = userRepository.findByEmail(request.getEmail())
            .orElseThrow(() ->
                    new RuntimeException("Invalid email or password"));

    if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
        throw new RuntimeException("Invalid email or password");
    }

    String token = jwtService.generateToken(user.getEmail());

    return LoginResponse.builder()
            .token(token)
            .id(user.getId())
            .name(user.getName())
            .email(user.getEmail())
            .build();
}
}