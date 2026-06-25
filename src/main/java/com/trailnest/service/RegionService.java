package com.trailnest.service;

import com.trailnest.entity.Region;
import com.trailnest.exception.DuplicateResourceException;
import com.trailnest.exception.ResourceNotFoundException;
import com.trailnest.repository.RegionRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class RegionService {

    private static final Logger log = LoggerFactory.getLogger(RegionService.class);

    private final RegionRepository regionRepository;

    public RegionService(RegionRepository regionRepository) {
        this.regionRepository = regionRepository;
    }

    public List<Region> findAll() {
        return regionRepository.findAll();
    }

    public Region findById(Long id) {
        return regionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Regiunea cu id " + id + " nu există"));
    }

    public Region create(Region region) {
        if (regionRepository.existsByNameIgnoreCase(region.getName())) {
            throw new DuplicateResourceException("Regiunea există deja");
        }
        log.info("Creată regiune: {}", region.getName());
        return regionRepository.save(region);
    }

    public Region update(Long id, Region updated) {
        Region existing = findById(id);
        if (!existing.getName().equalsIgnoreCase(updated.getName())
                && regionRepository.existsByNameIgnoreCase(updated.getName())) {
            throw new DuplicateResourceException("Regiunea există deja");
        }
        existing.setName(updated.getName());
        existing.setDescription(updated.getDescription());
        log.info("Actualizată regiune id={}", id);
        return regionRepository.save(existing);
    }

    public void delete(Long id) {
        if (!regionRepository.existsById(id)) {
            throw new ResourceNotFoundException("Regiunea cu id " + id + " nu există");
        }
        regionRepository.deleteById(id);
        log.info("Ștearsă regiune id={}", id);
    }
}
