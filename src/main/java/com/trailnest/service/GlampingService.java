package com.trailnest.service;

import com.trailnest.entity.Glamping;
import com.trailnest.entity.Region;
import com.trailnest.exception.ResourceNotFoundException;
import com.trailnest.repository.GlampingRepository;
import com.trailnest.repository.RegionRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class GlampingService {

    private static final Logger log = LoggerFactory.getLogger(GlampingService.class);

    private final GlampingRepository glampingRepository;
    private final RegionRepository regionRepository;
    private final PaginationHelper paginationHelper;

    public GlampingService(GlampingRepository glampingRepository,
                           RegionRepository regionRepository,
                           PaginationHelper paginationHelper) {
        this.glampingRepository = glampingRepository;
        this.regionRepository = regionRepository;
        this.paginationHelper = paginationHelper;
    }

    public Page<Glamping> findAll(int page, int size, String sortBy, String direction) {
        return glampingRepository.findAll(paginationHelper.createPageable(page, size, sortBy, direction));
    }

    public Page<Glamping> findByRegion(Long regionId, int page, int size, String sortBy, String direction) {
        return glampingRepository.findByRegionId(regionId,
                paginationHelper.createPageable(page, size, sortBy, direction));
    }

    public Glamping findById(Long id) {
        return glampingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Glamping cu id " + id + " nu există"));
    }

    public Glamping create(Glamping glamping, Long regionId) {
        Region region = regionRepository.findById(regionId)
                .orElseThrow(() -> new ResourceNotFoundException("Regiunea cu id " + regionId + " nu există"));
        glamping.setRegion(region);
        log.info("Creat glamping: {}", glamping.getName());
        return glampingRepository.save(glamping);
    }

    public Glamping update(Long id, Glamping updated, Long regionId) {
        Glamping existing = findById(id);
        Region region = regionRepository.findById(regionId)
                .orElseThrow(() -> new ResourceNotFoundException("Regiunea cu id " + regionId + " nu există"));
        existing.setName(updated.getName());
        existing.setDescription(updated.getDescription());
        existing.setPricePerNight(updated.getPricePerNight());
        existing.setCapacity(updated.getCapacity());
        existing.setImageUrl(updated.getImageUrl());
        existing.setRegion(region);
        log.info("Actualizat glamping id={}", id);
        return glampingRepository.save(existing);
    }

    public void delete(Long id) {
        if (!glampingRepository.existsById(id)) {
            throw new ResourceNotFoundException("Glamping cu id " + id + " nu există");
        }
        glampingRepository.deleteById(id);
        log.info("Șters glamping id={}", id);
    }
}
