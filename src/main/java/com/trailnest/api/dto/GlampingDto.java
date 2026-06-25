package com.trailnest.api.dto;

import java.util.List;

public record GlampingDto(
        String id,
        String name,
        String location,
        String region,
        List<String> amenities,
        List<String> images,
        List<ReviewDto> reviews,
        double rating,
        int reviewCount,
        double price,
        String description,
        List<String> nearbyTrails,
        CoordinatesDto coordinates
) {}
