package com.trailnest.service;

import com.trailnest.entity.Category;
import com.trailnest.entity.Difficulty;
import com.trailnest.entity.Region;
import com.trailnest.entity.Trail;
import com.trailnest.exception.ResourceNotFoundException;
import com.trailnest.repository.CategoryRepository;
import com.trailnest.repository.RegionRepository;
import com.trailnest.repository.TrailRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.Set;

@Service
@Transactional
public class TrailService {

    private static final Logger log = LoggerFactory.getLogger(TrailService.class);

    private final TrailRepository trailRepository;
    private final RegionRepository regionRepository;
    private final CategoryRepository categoryRepository;
    private final PaginationHelper paginationHelper;

    public TrailService(TrailRepository trailRepository,
                        RegionRepository regionRepository,
                        CategoryRepository categoryRepository,
                        PaginationHelper paginationHelper) {
        this.trailRepository = trailRepository;
        this.regionRepository = regionRepository;
        this.categoryRepository = categoryRepository;
        this.paginationHelper = paginationHelper;
    }

    public Page<Trail> findAll(int page, int size, String sortBy, String direction) {
        return trailRepository.findAll(paginationHelper.createPageable(page, size, sortBy, direction));
    }

    public Page<Trail> findByDifficulty(Difficulty difficulty, int page, int size, String sortBy, String direction) {
        return trailRepository.findByDifficulty(difficulty,
                paginationHelper.createPageable(page, size, sortBy, direction));
    }

    public Page<Trail> findByRegion(Long regionId, int page, int size, String sortBy, String direction) {
        return trailRepository.findByRegionId(regionId,
                paginationHelper.createPageable(page, size, sortBy, direction));
    }

    public Trail findById(Long id) {
        return trailRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Traseul cu id " + id + " nu există"));
    }

    public Trail create(Trail trail, Long regionId, Set<Long> categoryIds) {
        Region region = regionRepository.findById(regionId)
                .orElseThrow(() -> new ResourceNotFoundException("Regiunea cu id " + regionId + " nu există"));
        trail.setRegion(region);
        trail.setCategories(resolveCategories(categoryIds));
        log.info("Creat traseu: {}", trail.getName());
        return trailRepository.save(trail);
    }

    public Trail update(Long id, Trail updated, Long regionId, Set<Long> categoryIds) {
        Trail existing = findById(id);
        Region region = regionRepository.findById(regionId)
                .orElseThrow(() -> new ResourceNotFoundException("Regiunea cu id " + regionId + " nu există"));
        existing.setName(updated.getName());
        existing.setDescription(updated.getDescription());
        existing.setDifficulty(updated.getDifficulty());
        existing.setLengthKm(updated.getLengthKm());
        existing.setDurationHours(updated.getDurationHours());
        existing.setElevationGainM(updated.getElevationGainM());
        existing.setRegion(region);
        existing.setCategories(resolveCategories(categoryIds));
        log.info("Actualizat traseu id={}", id);
        return trailRepository.save(existing);
    }

    public void delete(Long id) {
        if (!trailRepository.existsById(id)) {
            throw new ResourceNotFoundException("Traseul cu id " + id + " nu există");
        }
        trailRepository.deleteById(id);
        log.info("Șters traseu id={}", id);
    }

    private Set<Category> resolveCategories(Set<Long> categoryIds) {
        Set<Category> categories = new HashSet<>();
        if (categoryIds != null) {
            for (Long categoryId : categoryIds) {
                categories.add(categoryRepository.findById(categoryId)
                        .orElseThrow(() -> new ResourceNotFoundException(
                                "Categoria cu id " + categoryId + " nu există")));
            }
        }
        return categories;
    }
}
