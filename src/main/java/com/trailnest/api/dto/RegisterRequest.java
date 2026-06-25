package com.trailnest.api.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RegisterRequest(
        @NotBlank(message = "Username obligatoriu")
        @Size(min = 3, max = 50, message = "Username între 3 și 50 caractere")
        String username,

        @NotBlank(message = "Email obligatoriu")
        @Email(message = "Email invalid")
        String email,

        @NotBlank(message = "Parola este obligatorie")
        @Size(min = 6, message = "Parola trebuie să aibă cel puțin 6 caractere")
        String password,

        @NotBlank(message = "Confirmarea parolei este obligatorie")
        String confirmPassword
) {
}
