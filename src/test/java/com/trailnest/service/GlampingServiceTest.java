package com.trailnest.service;

import com.trailnest.entity.Glamping;
import com.trailnest.entity.Region;
import com.trailnest.exception.ResourceNotFoundException;
import com.trailnest.repository.GlampingRepository;
import com.trailnest.repository.RegionRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class GlampingServiceTest {

    @Mock
    private GlampingRepository glampingRepository;
    @Mock
    private RegionRepository regionRepository;
    @Mock
    private PaginationHelper paginationHelper;

    @InjectMocks
    private GlampingService glampingService;

    @Test
    void create_setsRegion() {
        Glamping glamping = new Glamping();
        glamping.setName("Cabana");
        glamping.setPricePerNight(new BigDecimal("200"));
        glamping.setCapacity(4);
        Region region = new Region();
        region.setId(1L);

        when(regionRepository.findById(1L)).thenReturn(Optional.of(region));
        when(glampingRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        Glamping result = glampingService.create(glamping, 1L);

        assertEquals(region, result.getRegion());
    }

    @Test
    void findById_throwsWhenMissing() {
        when(glampingRepository.findById(1L)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> glampingService.findById(1L));
    }

    @Test
    void update_changesFields() {
        Glamping existing = new Glamping();
        existing.setId(1L);
        existing.setName("Old");
        Glamping updated = new Glamping();
        updated.setName("New");
        updated.setDescription("Desc");
        updated.setPricePerNight(new BigDecimal("150"));
        updated.setCapacity(6);
        Region region = new Region();
        region.setId(2L);

        when(glampingRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(regionRepository.findById(2L)).thenReturn(Optional.of(region));
        when(glampingRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        Glamping result = glampingService.update(1L, updated, 2L);

        assertEquals("New", result.getName());
        assertEquals(region, result.getRegion());
    }

    @Test
    void delete_throwsWhenMissing() {
        when(glampingRepository.existsById(1L)).thenReturn(false);
        assertThrows(ResourceNotFoundException.class, () -> glampingService.delete(1L));
    }
}
