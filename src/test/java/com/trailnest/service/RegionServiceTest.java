package com.trailnest.service;

import com.trailnest.entity.Region;
import com.trailnest.exception.DuplicateResourceException;
import com.trailnest.exception.ResourceNotFoundException;
import com.trailnest.repository.RegionRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class RegionServiceTest {

    @Mock
    private RegionRepository regionRepository;

    @InjectMocks
    private RegionService regionService;

    @Test
    void findById_returnsRegion() {
        Region region = new Region();
        region.setId(1L);
        region.setName("Carpați");
        when(regionRepository.findById(1L)).thenReturn(Optional.of(region));

        Region result = regionService.findById(1L);

        assertEquals("Carpați", result.getName());
    }

    @Test
    void findById_throwsWhenMissing() {
        when(regionRepository.findById(99L)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> regionService.findById(99L));
    }

    @Test
    void create_throwsOnDuplicate() {
        Region region = new Region();
        region.setName("Carpați");
        when(regionRepository.existsByNameIgnoreCase("Carpați")).thenReturn(true);

        assertThrows(DuplicateResourceException.class, () -> regionService.create(region));
    }

    @Test
    void create_savesRegion() {
        Region region = new Region();
        region.setName("Apuseni");
        when(regionRepository.existsByNameIgnoreCase("Apuseni")).thenReturn(false);
        when(regionRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        Region saved = regionService.create(region);

        assertEquals("Apuseni", saved.getName());
        verify(regionRepository).save(region);
    }

    @Test
    void delete_throwsWhenMissing() {
        when(regionRepository.existsById(1L)).thenReturn(false);
        assertThrows(ResourceNotFoundException.class, () -> regionService.delete(1L));
    }

    @Test
    void update_changesFields() {
        Region existing = new Region();
        existing.setId(1L);
        existing.setName("Vechi");
        Region updated = new Region();
        updated.setName("Nou");
        updated.setDescription("Desc");

        when(regionRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(regionRepository.existsByNameIgnoreCase("Nou")).thenReturn(false);
        when(regionRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        Region result = regionService.update(1L, updated);

        assertEquals("Nou", result.getName());
        assertEquals("Desc", result.getDescription());
    }
}
