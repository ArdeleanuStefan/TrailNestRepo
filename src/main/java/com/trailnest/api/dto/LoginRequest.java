package com.trailnest.api.dto;

import jakarta.validation.constraints.NotBlank;

public record LoginRequest(
        @NotBlank(message = "Username sau email obligatoriu")
        String login,

        @NotBlank(message = "Parola este obligatorie")
        String password
) {
}
