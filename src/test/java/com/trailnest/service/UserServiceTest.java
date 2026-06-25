package com.trailnest.service;

import com.trailnest.entity.*;
import com.trailnest.exception.DuplicateResourceException;
import com.trailnest.exception.ResourceNotFoundException;
import com.trailnest.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository userRepository;
    @Mock
    private PasswordEncoder passwordEncoder;

    @InjectMocks
    private UserService userService;

    @Test
    void create_encodesPasswordAndAssignsDefaultRole() {
        User user = new User();
        user.setUsername("test");
        user.setEmail("test@test.ro");

        when(userRepository.existsByUsername("test")).thenReturn(false);
        when(userRepository.existsByEmail("test@test.ro")).thenReturn(false);
        when(passwordEncoder.encode("secret")).thenReturn("encoded");
        when(userRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        User result = userService.create(user, "secret");

        assertEquals("encoded", result.getPassword());
        assertTrue(result.getRoles().contains(Role.USER));
    }

    @Test
    void create_throwsOnDuplicateUsername() {
        User user = new User();
        user.setUsername("dup");
        when(userRepository.existsByUsername("dup")).thenReturn(true);

        assertThrows(DuplicateResourceException.class, () -> userService.create(user, "pass"));
    }

    @Test
    void findById_throwsWhenMissing() {
        when(userRepository.findById(1L)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> userService.findById(1L));
    }

    @Test
    void update_keepsPasswordWhenBlank() {
        User existing = new User();
        existing.setId(1L);
        existing.setUsername("u1");
        existing.setEmail("u1@test.ro");
        existing.setPassword("old");
        existing.setRoles(Set.of(Role.USER));

        User updated = new User();
        updated.setUsername("u1");
        updated.setEmail("u1@test.ro");
        updated.setEnabled(true);
        updated.setRoles(Set.of(Role.USER));

        when(userRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(userRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        User result = userService.update(1L, updated, "");

        assertEquals("old", result.getPassword());
        verify(passwordEncoder, never()).encode(any());
    }

    @Test
    void updateProfile_createsProfileWhenMissing() {
        User user = new User();
        user.setId(1L);
        UserProfile profileData = new UserProfile();
        profileData.setBio("Bio nou");
        profileData.setCity("Cluj");

        when(userRepository.findById(1L)).thenReturn(Optional.of(user));
        when(userRepository.save(any())).thenAnswer(inv -> {
            User saved = inv.getArgument(0);
            if (saved.getProfile() == null) {
                UserProfile p = new UserProfile();
                p.setBio(profileData.getBio());
                saved.setProfile(p);
            }
            return saved;
        });

        UserProfile result = userService.updateProfile(1L, profileData);

        assertNotNull(result);
        verify(userRepository).save(any());
    }

    @Test
    void delete_removesUser() {
        when(userRepository.existsById(1L)).thenReturn(true);
        userService.delete(1L);
        verify(userRepository).deleteById(1L);
    }
}
