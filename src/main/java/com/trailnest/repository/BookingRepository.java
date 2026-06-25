package com.trailnest.repository;

import com.trailnest.entity.Booking;
import com.trailnest.entity.BookingStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    @EntityGraph(attributePaths = {"glamping", "user", "glamping.region"})
    @Override
    Page<Booking> findAll(Pageable pageable);

    @EntityGraph(attributePaths = {"glamping", "user", "glamping.region"})
    @Override
    Optional<Booking> findById(Long id);

    @EntityGraph(attributePaths = {"glamping", "user"})
    Page<Booking> findByUserId(Long userId, Pageable pageable);

    @EntityGraph(attributePaths = {"glamping", "user"})
    Page<Booking> findByStatus(BookingStatus status, Pageable pageable);
}
