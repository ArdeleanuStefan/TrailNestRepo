package com.trailnest.service;

import com.trailnest.entity.User;
import com.trailnest.exception.BusinessValidationException;
import com.trailnest.exception.UnauthorizedException;
import com.trailnest.repository.UserRepository;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final UserService userService;
    private final AuthenticationManager authenticationManager;

    public AuthService(UserRepository userRepository,
                       UserService userService,
                       AuthenticationManager authenticationManager) {
        this.userRepository = userRepository;
        this.userService = userService;
        this.authenticationManager = authenticationManager;
    }

    @Transactional(readOnly = true)
    public User login(String login, String password) {
        String username = resolveUsername(login);

        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(username, password));
            SecurityContext context = SecurityContextHolder.createEmptyContext();
            context.setAuthentication(authentication);
            SecurityContextHolder.setContext(context);
        } catch (BadCredentialsException ex) {
            throw new UnauthorizedException("Email/username sau parolă incorectă");
        }

        return userRepository.findByUsername(username)
                .orElseThrow(() -> new UnauthorizedException("Utilizator negăsit"));
    }

    @Transactional(readOnly = true)
    public User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null
                || !authentication.isAuthenticated()
                || !(authentication.getPrincipal() instanceof org.springframework.security.core.userdetails.User details)) {
            throw new UnauthorizedException("Nu ești autentificat");
        }

        return userRepository.findByUsername(details.getUsername())
                .orElseThrow(() -> new UnauthorizedException("Utilizator negăsit"));
    }

    public void logout() {
        SecurityContextHolder.clearContext();
    }

    @Transactional
    public User register(String username, String email, String password, String confirmPassword) {
        if (!password.equals(confirmPassword)) {
            throw new BusinessValidationException("Parolele nu coincid");
        }

        User user = new User();
        user.setUsername(username);
        user.setEmail(email);
        user.setEnabled(true);
        user = userService.create(user, password);

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(user.getUsername(), password));
        SecurityContext context = SecurityContextHolder.createEmptyContext();
        context.setAuthentication(authentication);
        SecurityContextHolder.setContext(context);

        return userRepository.findByUsername(user.getUsername())
                .orElseThrow(() -> new UnauthorizedException("Utilizator negăsit"));
    }

    private String resolveUsername(String login) {
        return userRepository.findByUsername(login)
                .map(User::getUsername)
                .orElseGet(() -> userRepository.findByEmail(login)
                        .map(User::getUsername)
                        .orElse(login));
    }
}
