package com.trailnest.integration;

import com.trailnest.entity.*;
import com.trailnest.repository.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpSession;

import java.util.Set;

import static org.hamcrest.Matchers.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@Transactional
class TrailNestIntegrationTest {

    @Autowired
    private MockMvc mockMvc;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private RegionRepository regionRepository;
    @Autowired
    private TrailRepository trailRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;

    private Region region;

    @BeforeEach
    void setUp() {
        region = new Region();
        region.setName("Test Region");
        region = regionRepository.save(region);

        User admin = new User();
        admin.setUsername("admin");
        admin.setEmail("admin@test.ro");
        admin.setPassword(passwordEncoder.encode("admin123"));
        admin.setRoles(Set.of(Role.ADMIN));
        userRepository.save(admin);
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void scenario1_adminCanViewTrailsList() throws Exception {
        Trail trail = new Trail();
        trail.setName("Integration Trail");
        trail.setDifficulty(Difficulty.USOR);
        trail.setLengthKm(5.0);
        trail.setDurationHours(2);
        trail.setElevationGainM(100);
        trail.setRegion(region);
        trailRepository.save(trail);

        mockMvc.perform(get("/admin/trails"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("Integration Trail")));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void scenario2_adminCanCreateRegion() throws Exception {
        mockMvc.perform(post("/admin/regions")
                        .with(csrf())
                        .param("name", "Maramureș")
                        .param("description", "Nord"))
                .andExpect(status().is3xxRedirection())
                .andExpect(redirectedUrl("/admin/regions"));

        assertTrue(regionRepository.findByNameIgnoreCase("Maramureș").isPresent());
    }

    @Test
    @WithMockUser(username = "user", roles = "USER")
    void scenario3_authenticatedUserCanAccessBookings() throws Exception {
        mockMvc.perform(get("/admin/bookings"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("Rezervări")));
    }

    @Test
    void scenario4_unauthenticatedUserRedirectedFromBookings() throws Exception {
        mockMvc.perform(get("/admin/bookings"))
                .andExpect(status().is3xxRedirection());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void scenario5_adminCanCreateTrailEndToEnd() throws Exception {
        mockMvc.perform(post("/admin/trails")
                        .with(csrf())
                        .param("name", "E2E Trail")
                        .param("description", "Test")
                        .param("difficulty", "MEDIU")
                        .param("lengthKm", "12")
                        .param("durationHours", "6")
                        .param("elevationGainM", "800")
                        .param("regionId", region.getId().toString()))
                .andExpect(status().is3xxRedirection());

        assertEquals(1, trailRepository.findAll().stream()
                .filter(t -> "E2E Trail".equals(t.getName())).count());
    }

    @Test
    void apiLogin_validCredentials_returnsUserAndSession() throws Exception {
        MockHttpSession session = new MockHttpSession();

        mockMvc.perform(post("/api/auth/login")
                        .session(session)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"login":"admin","password":"admin123"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.user.username").value("admin"))
                .andExpect(jsonPath("$.user.email").value("admin@test.ro"));

        mockMvc.perform(get("/api/auth/me").session(session))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.user.username").value("admin"));
    }

    @Test
    void apiLogin_invalidCredentials_returns401() throws Exception {
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"login":"admin","password":"wrong"}
                                """))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.message", containsString("incorect")));
    }

    @Test
    void apiRegister_validRequest_createsUserAndSession() throws Exception {
        MockHttpSession session = new MockHttpSession();

        mockMvc.perform(post("/api/auth/register")
                        .session(session)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "username": "miruna",
                                  "email": "miruna@trailnest.ro",
                                  "password": "parola123",
                                  "confirmPassword": "parola123"
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.user.username").value("miruna"))
                .andExpect(jsonPath("$.user.email").value("miruna@trailnest.ro"));

        mockMvc.perform(get("/api/auth/me").session(session))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.user.username").value("miruna"));
    }

    @Test
    void apiRegister_duplicateUsername_returns409() throws Exception {
        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "username": "admin",
                                  "email": "nou@trailnest.ro",
                                  "password": "parola123",
                                  "confirmPassword": "parola123"
                                }
                                """))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.message", containsString("Username")));
    }
}
