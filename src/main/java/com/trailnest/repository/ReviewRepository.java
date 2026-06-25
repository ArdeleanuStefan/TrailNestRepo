package com.trailnest.repository;

import com.trailnest.entity.Review;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ReviewRepository extends JpaRepository<Review, Long> {

    @EntityGraph(attributePaths = {"trail", "user"})
    @Override
    Page<Review> findAll(Pageable pageable);

    @EntityGraph(attributePaths = {"trail", "user"})
    @Override
    Optional<Review> findById(Long id);

    @EntityGraph(attributePaths = {"trail", "user"})
    Page<Review> findByTrailId(Long trailId, Pageable pageable);

    @EntityGraph(attributePaths = {"trail", "user"})
    Page<Review> findByUserId(Long userId, Pageable pageable);
}
