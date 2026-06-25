package com.trailnest.api.dto;

import java.util.List;

public record TrailDto(
        String id,
        String title,
        String difficulty,
        String duration,
        String distance,
        String elevation,
        int elevationGainM,
        String crowdLevel,
        String location,
        String region,
        List<String> images,
        String description,
        List<ReviewDto> reviews,
        double rating,
        int reviewCount,
        WeatherDto weather,
        CoordinatesDto coordinates,
        List<String> tags
) {}
