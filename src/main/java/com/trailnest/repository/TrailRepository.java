package com.trailnest.repository;

import com.trailnest.entity.Trail;
import com.trailnest.entity.Difficulty;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface TrailRepository extends JpaRepository<Trail, Long> {

    @EntityGraph(attributePaths = {"region", "categories", "reviews", "reviews.user", "imageUrls"})
    @Override
    Page<Trail> findAll(Pageable pageable);

    @EntityGraph(attributePaths = {"region", "categories", "reviews", "reviews.user", "imageUrls"})
    @Override
    Optional<Trail> findById(Long id);

    @EntityGraph(attributePaths = {"region"})
    Page<Trail> findByDifficulty(Difficulty difficulty, Pageable pageable);

    @EntityGraph(attributePaths = {"region"})
    Page<Trail> findByRegionId(Long regionId, Pageable pageable);

    Optional<Trail> findByName(String name);
}
