package com.trailnest.api.dto;

import java.util.List;

public record AuthUserDto(
        Long id,
        String username,
        String email,
        List<String> roles,
        String bio,
        String city
) {
}
