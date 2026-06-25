package com.trailnest.service;

import com.trailnest.entity.Role;
import com.trailnest.entity.User;
import com.trailnest.entity.UserProfile;
import com.trailnest.exception.DuplicateResourceException;
import com.trailnest.exception.ResourceNotFoundException;
import com.trailnest.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Set;

@Service
@Transactional
public class UserService {

    private static final Logger log = LoggerFactory.getLogger(UserService.class);

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public List<User> findAll() {
        log.debug("Listare utilizatori");
        return userRepository.findAll();
    }

    public User findById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Utilizatorul cu id " + id + " nu există"));
    }

    public User findByUsername(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Utilizatorul " + username + " nu există"));
    }

    public User create(User user, String rawPassword) {
        if (userRepository.existsByUsername(user.getUsername())) {
            throw new DuplicateResourceException("Username-ul este deja folosit");
        }
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new DuplicateResourceException("Email-ul este deja folosit");
        }
        user.setPassword(passwordEncoder.encode(rawPassword));
        if (user.getRoles() == null || user.getRoles().isEmpty()) {
            user.setRoles(Set.of(Role.USER));
        }
        log.info("Creat utilizator: {}", user.getUsername());
        return userRepository.save(user);
    }

    public User update(Long id, User updated, String rawPassword) {
        User existing = findById(id);
        if (!existing.getUsername().equals(updated.getUsername())
                && userRepository.existsByUsername(updated.getUsername())) {
            throw new DuplicateResourceException("Username-ul este deja folosit");
        }
        if (!existing.getEmail().equals(updated.getEmail())
                && userRepository.existsByEmail(updated.getEmail())) {
            throw new DuplicateResourceException("Email-ul este deja folosit");
        }
        existing.setUsername(updated.getUsername());
        existing.setEmail(updated.getEmail());
        existing.setEnabled(updated.isEnabled());
        existing.setRoles(updated.getRoles());
        if (rawPassword != null && !rawPassword.isBlank()) {
            existing.setPassword(passwordEncoder.encode(rawPassword));
        }
        log.info("Actualizat utilizator id={}", id);
        return userRepository.save(existing);
    }

    public void delete(Long id) {
        if (!userRepository.existsById(id)) {
            throw new ResourceNotFoundException("Utilizatorul cu id " + id + " nu există");
        }
        userRepository.deleteById(id);
        log.info("Șters utilizator id={}", id);
    }

    public UserProfile updateProfile(Long userId, UserProfile profileData) {
        User user = findById(userId);
        UserProfile profile = user.getProfile();
        if (profile == null) {
            profile = new UserProfile();
            user.setProfile(profile);
        }
        profile.setBio(profileData.getBio());
        profile.setPhone(profileData.getPhone());
        profile.setAvatarUrl(profileData.getAvatarUrl());
        profile.setCity(profileData.getCity());
        log.info("Actualizat profil pentru user id={}", userId);
        return userRepository.save(user).getProfile();
    }
}
