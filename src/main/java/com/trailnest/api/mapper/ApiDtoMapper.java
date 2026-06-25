package com.trailnest.api.mapper;

import com.trailnest.api.dto.*;
import com.trailnest.entity.*;
import org.springframework.stereotype.Component;

import java.util.Comparator;
import java.util.List;
import java.util.Locale;

@Component
public class ApiDtoMapper {

    public TrailDto toTrailDto(Trail trail) {
        List<ReviewDto> reviews = trail.getReviews().stream()
                .sorted(Comparator.comparing(Review::getReviewDate).reversed())
                .map(this::toReviewDto)
                .toList();

        double rating = reviews.isEmpty()
                ? 4.5
                : reviews.stream().mapToInt(ReviewDto::rating).average().orElse(4.5);

        List<String> images = trail.getImageUrls().isEmpty()
                ? List.of("https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80")
                : trail.getImageUrls();

        List<String> tags = trail.getCategories().stream()
                .map(c -> c.getName().toLowerCase(Locale.ROOT))
                .toList();

        return new TrailDto(
                String.valueOf(trail.getId()),
                trail.getName(),
                mapDifficulty(trail.getDifficulty()),
                formatDuration(trail),
                formatDistance(trail.getLengthKm()),
                "+" + trail.getElevationGainM() + " m",
                trail.getElevationGainM(),
                mapCrowdLevel(trail.getCrowdLevel()),
                trail.getLocation() != null ? trail.getLocation() : trail.getRegion().getName(),
                trail.getRegion().getName(),
                images,
                trail.getDescription() != null ? trail.getDescription() : "",
                reviews,
                Math.round(rating * 10.0) / 10.0,
                reviews.isEmpty() ? 0 : reviews.size(),
                syntheticWeather(trail.getId()),
                new CoordinatesDto(
                        trail.getLatitude() != null ? trail.getLatitude() : 45.5,
                        trail.getLongitude() != null ? trail.getLongitude() : 25.5
                ),
                tags
        );
    }

    public GlampingDto toGlampingDto(Glamping glamping) {
        List<ReviewDto> reviews = List.of();
        double rating = 4.7;
        int reviewCount = 0;

        List<String> images = glamping.getImageUrls().isEmpty()
                ? (glamping.getImageUrl() != null
                    ? List.of(glamping.getImageUrl())
                    : List.of("https://images.unsplash.com/photo-1478131143081-80f7f84b84e7?w=800&q=80"))
                : List.copyOf(glamping.getImageUrls());

        List<String> nearby = glamping.getNearbyTrails().stream()
                .map(t -> String.valueOf(t.getId()))
                .toList();

        return new GlampingDto(
                String.valueOf(glamping.getId()),
                glamping.getName(),
                glamping.getLocation() != null ? glamping.getLocation() : glamping.getRegion().getName(),
                glamping.getRegion().getName(),
                List.copyOf(glamping.getAmenities()),
                images,
                reviews,
                rating,
                reviewCount,
                glamping.getPricePerNight().doubleValue(),
                glamping.getDescription() != null ? glamping.getDescription() : "",
                nearby,
                new CoordinatesDto(
                        glamping.getLatitude() != null ? glamping.getLatitude() : 45.5,
                        glamping.getLongitude() != null ? glamping.getLongitude() : 25.5
                )
        );
    }

    private ReviewDto toReviewDto(Review review) {
        String author = review.getUser().getUsername();
        return new ReviewDto(
                String.valueOf(review.getId()),
                author,
                "https://i.pravatar.cc/150?u=" + author,
                review.getRating(),
                review.getReviewDate().toString(),
                review.getComment() != null ? review.getComment() : ""
        );
    }

    private String mapDifficulty(Difficulty difficulty) {
        return switch (difficulty) {
            case USOR -> "easy";
            case MEDIU -> "moderate";
            case GREU -> "hard";
            case EXTREM -> "expert";
        };
    }

    private String mapCrowdLevel(CrowdLevel level) {
        if (level == null) {
            return "moderate";
        }
        return switch (level) {
            case LOW -> "low";
            case MODERATE -> "moderate";
            case HIGH -> "high";
        };
    }

    private String formatDuration(Trail trail) {
        int totalMinutes = trail.getDurationMinutes() != null
                ? trail.getDurationMinutes()
                : trail.getDurationHours() * 60;
        int hours = totalMinutes / 60;
        int minutes = totalMinutes % 60;
        if (minutes == 0) {
            return hours + "h";
        }
        return hours + "h " + minutes + "m";
    }

    private String formatDistance(double km) {
        return String.format(Locale.ROOT, "%.1f km", km).replace('.', ',');
    }

    private WeatherDto syntheticWeather(Long trailId) {
        int seed = trailId != null ? trailId.intValue() : 1;
        String[] icons = {"sun", "cloud", "rain"};
        String[] conditions = {"Însorit", "Parțial înnorat", "Burniță ușoară"};
        int idx = seed % 3;
        return new WeatherDto(12 + seed % 8, conditions[idx], icons[idx], 55 + seed % 30, 8 + seed % 10);
    }

    public AuthUserDto toAuthUserDto(User user) {
        List<String> roles = user.getRoles().stream()
                .map(Role::name)
                .toList();
        UserProfile profile = user.getProfile();
        return new AuthUserDto(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                roles,
                profile != null ? profile.getBio() : null,
                profile != null ? profile.getCity() : null
        );
    }
}
