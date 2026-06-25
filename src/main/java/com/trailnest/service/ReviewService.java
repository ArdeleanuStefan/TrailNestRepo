package com.trailnest.service;

import com.trailnest.entity.Review;
import com.trailnest.entity.Trail;
import com.trailnest.entity.User;
import com.trailnest.exception.BusinessValidationException;
import com.trailnest.exception.ResourceNotFoundException;
import com.trailnest.repository.ReviewRepository;
import com.trailnest.repository.TrailRepository;
import com.trailnest.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

@Service
@Transactional
public class ReviewService {

    private static final Logger log = LoggerFactory.getLogger(ReviewService.class);

    private final ReviewRepository reviewRepository;
    private final UserRepository userRepository;
    private final TrailRepository trailRepository;
    private final PaginationHelper paginationHelper;

    public ReviewService(ReviewRepository reviewRepository,
                         UserRepository userRepository,
                         TrailRepository trailRepository,
                         PaginationHelper paginationHelper) {
        this.reviewRepository = reviewRepository;
        this.userRepository = userRepository;
        this.trailRepository = trailRepository;
        this.paginationHelper = paginationHelper;
    }

    public Page<Review> findAll(int page, int size, String sortBy, String direction) {
        return reviewRepository.findAll(paginationHelper.createPageable(page, size, sortBy, direction));
    }

    public Review findById(Long id) {
        return reviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Recenzia cu id " + id + " nu există"));
    }

    public Review create(Review review, Long userId, Long trailId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Utilizatorul cu id " + userId + " nu există"));
        Trail trail = trailRepository.findById(trailId)
                .orElseThrow(() -> new ResourceNotFoundException("Traseul cu id " + trailId + " nu există"));
        if (review.getRating() < 1 || review.getRating() > 5) {
            throw new BusinessValidationException("Rating-ul trebuie să fie între 1 și 5");
        }
        review.setUser(user);
        review.setTrail(trail);
        review.setReviewDate(review.getReviewDate() != null ? review.getReviewDate() : LocalDate.now());
        log.info("Creată recenzie pentru traseu id={}", trailId);
        return reviewRepository.save(review);
    }

    public Review update(Long id, Review updated) {
        Review existing = findById(id);
        if (updated.getRating() < 1 || updated.getRating() > 5) {
            throw new BusinessValidationException("Rating-ul trebuie să fie între 1 și 5");
        }
        existing.setRating(updated.getRating());
        existing.setComment(updated.getComment());
        existing.setReviewDate(updated.getReviewDate());
        log.info("Actualizată recenzie id={}", id);
        return reviewRepository.save(existing);
    }

    public void delete(Long id) {
        if (!reviewRepository.existsById(id)) {
            throw new ResourceNotFoundException("Recenzia cu id " + id + " nu există");
        }
        reviewRepository.deleteById(id);
        log.info("Ștearsă recenzie id={}", id);
    }
}
