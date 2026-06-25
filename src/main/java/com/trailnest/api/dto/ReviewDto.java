package com.trailnest.api.dto;

public record ReviewDto(
        String id,
        String author,
        String avatar,
        int rating,
        String date,
        String comment
) {}
