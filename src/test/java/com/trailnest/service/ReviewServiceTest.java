package com.trailnest.service;

import com.trailnest.entity.*;
import com.trailnest.exception.BusinessValidationException;
import com.trailnest.exception.ResourceNotFoundException;
import com.trailnest.repository.ReviewRepository;
import com.trailnest.repository.TrailRepository;
import com.trailnest.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ReviewServiceTest {

    @Mock
    private ReviewRepository reviewRepository;
    @Mock
    private UserRepository userRepository;
    @Mock
    private TrailRepository trailRepository;
    @Mock
    private PaginationHelper paginationHelper;

    @InjectMocks
    private ReviewService reviewService;

    @Test
    void create_savesReview() {
        User user = new User();
        user.setId(1L);
        Trail trail = new Trail();
        trail.setId(2L);
        Review review = new Review();
        review.setRating(5);
        review.setComment("Super!");

        when(userRepository.findById(1L)).thenReturn(Optional.of(user));
        when(trailRepository.findById(2L)).thenReturn(Optional.of(trail));
        when(reviewRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        Review result = reviewService.create(review, 1L, 2L);

        assertEquals(5, result.getRating());
        assertEquals(LocalDate.now(), result.getReviewDate());
    }

    @Test
    void create_rejectsInvalidRating() {
        Review review = new Review();
        review.setRating(6);
        when(userRepository.findById(1L)).thenReturn(Optional.of(new User()));
        when(trailRepository.findById(1L)).thenReturn(Optional.of(new Trail()));

        assertThrows(BusinessValidationException.class,
                () -> reviewService.create(review, 1L, 1L));
    }

    @Test
    void delete_throwsWhenMissing() {
        when(reviewRepository.existsById(1L)).thenReturn(false);
        assertThrows(ResourceNotFoundException.class, () -> reviewService.delete(1L));
    }

    @Test
    void update_changesRating() {
        Review existing = new Review();
        existing.setId(1L);
        existing.setRating(3);
        Review updated = new Review();
        updated.setRating(4);
        updated.setComment("Updated");
        updated.setReviewDate(LocalDate.now());

        when(reviewRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(reviewRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        assertEquals(4, reviewService.update(1L, updated).getRating());
    }
}
