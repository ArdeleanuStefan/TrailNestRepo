package com.trailnest.api.dto;

public record WeatherDto(
        int temp,
        String condition,
        String icon,
        int humidity,
        int windSpeed
) {}
