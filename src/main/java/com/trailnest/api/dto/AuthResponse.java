package com.trailnest.api.dto;

public record AuthResponse(
        String message,
        AuthUserDto user
) {
}
