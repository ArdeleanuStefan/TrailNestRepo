package com.trailnest.integration;

import com.trailnest.entity.*;
import com.trailnest.repository.RegionRepository;
import com.trailnest.repository.TrailRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class TrailsPageLazyLoadTest {

    @Autowired
    private MockMvc mockMvc;
    @Autowired
    private TrailRepository trailRepository;
    @Autowired
    private RegionRepository regionRepository;

    @Test
    @WithMockUser(roles = "ADMIN")
    void trailsListWithRegionData_doesNotReturn500() throws Exception {
        Region region = new Region();
        region.setName("Carpați");
        region = regionRepository.save(region);

        Trail trail = new Trail();
        trail.setName("Test Trail");
        trail.setDifficulty(Difficulty.MEDIU);
        trail.setLengthKm(10.0);
        trail.setDurationHours(5);
        trail.setElevationGainM(500);
        trail.setRegion(region);
        trailRepository.save(trail);

        mockMvc.perform(get("/admin/trails"))
                .andExpect(status().isOk());
    }
}
