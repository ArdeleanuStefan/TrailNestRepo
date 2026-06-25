package com.trailnest.service;

import com.trailnest.entity.*;
import com.trailnest.exception.ResourceNotFoundException;
import com.trailnest.repository.CategoryRepository;
import com.trailnest.repository.RegionRepository;
import com.trailnest.repository.TrailRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class TrailServiceTest {

    @Mock
    private TrailRepository trailRepository;
    @Mock
    private RegionRepository regionRepository;
    @Mock
    private CategoryRepository categoryRepository;
    @Mock
    private PaginationHelper paginationHelper;

    @InjectMocks
    private TrailService trailService;

    @Test
    void create_linksRegionAndCategories() {
        Trail trail = new Trail();
        trail.setName("Test Trail");
        trail.setDifficulty(Difficulty.MEDIU);
        trail.setLengthKm(10.0);
        trail.setDurationHours(5);
        trail.setElevationGainM(500);

        Region region = new Region();
        region.setId(1L);
        Category category = new Category();
        category.setId(2L);

        when(regionRepository.findById(1L)).thenReturn(Optional.of(region));
        when(categoryRepository.findById(2L)).thenReturn(Optional.of(category));
        when(trailRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        Trail result = trailService.create(trail, 1L, Set.of(2L));

        assertEquals(region, result.getRegion());
        assertEquals(1, result.getCategories().size());
    }

    @Test
    void findById_throwsWhenMissing() {
        when(trailRepository.findById(1L)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> trailService.findById(1L));
    }

    @Test
    void delete_removesTrail() {
        when(trailRepository.existsById(1L)).thenReturn(true);
        trailService.delete(1L);
        verify(trailRepository).deleteById(1L);
    }

    @Test
    void update_changesTrailFields() {
        Trail existing = new Trail();
        existing.setId(1L);
        existing.setName("Old");
        Trail updated = new Trail();
        updated.setName("New");
        updated.setDescription("Desc");
        updated.setDifficulty(Difficulty.GREU);
        updated.setLengthKm(15.0);
        updated.setDurationHours(8);
        updated.setElevationGainM(1000);
        Region region = new Region();
        region.setId(1L);

        when(trailRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(regionRepository.findById(1L)).thenReturn(Optional.of(region));
        when(trailRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        Trail result = trailService.update(1L, updated, 1L, Set.of());

        assertEquals("New", result.getName());
        assertEquals(Difficulty.GREU, result.getDifficulty());
    }
}
