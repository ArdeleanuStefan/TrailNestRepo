package com.trailnest.repository;

import com.trailnest.entity.Glamping;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface GlampingRepository extends JpaRepository<Glamping, Long> {

    @EntityGraph(attributePaths = {"region", "nearbyTrails", "imageUrls", "amenities"})
    @Override
    Page<Glamping> findAll(Pageable pageable);

    @EntityGraph(attributePaths = {"region", "nearbyTrails", "imageUrls", "amenities"})
    @Override
    Optional<Glamping> findById(Long id);

    @EntityGraph(attributePaths = {"region", "nearbyTrails", "imageUrls", "amenities"})
    Page<Glamping> findByRegionId(Long regionId, Pageable pageable);

    Optional<Glamping> findByName(String name);
}
