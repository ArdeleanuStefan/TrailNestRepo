package com.trailnest.api;

import com.trailnest.api.dto.AuthResponse;
import com.trailnest.api.dto.LoginRequest;
import com.trailnest.api.dto.RegisterRequest;
import com.trailnest.api.mapper.ApiDtoMapper;
import com.trailnest.entity.User;
import com.trailnest.service.AuthService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthRestController {

    private final AuthService authService;
    private final ApiDtoMapper mapper;
    private final SecurityContextRepository securityContextRepository =
            new HttpSessionSecurityContextRepository();

    public AuthRestController(AuthService authService, ApiDtoMapper mapper) {
        this.authService = authService;
        this.mapper = mapper;
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request,
                              HttpServletRequest httpRequest,
                              HttpServletResponse httpResponse) {
        User user = authService.login(request.login(), request.password());
        SecurityContext context = SecurityContextHolder.getContext();
        securityContextRepository.saveContext(context, httpRequest, httpResponse);
        return new AuthResponse("Autentificare reușită", mapper.toAuthUserDto(user));
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public AuthResponse register(@Valid @RequestBody RegisterRequest request,
                                 HttpServletRequest httpRequest,
                                 HttpServletResponse httpResponse) {
        User user = authService.register(
                request.username(),
                request.email(),
                request.password(),
                request.confirmPassword());
        SecurityContext context = SecurityContextHolder.getContext();
        securityContextRepository.saveContext(context, httpRequest, httpResponse);
        return new AuthResponse("Cont creat cu succes", mapper.toAuthUserDto(user));
    }

    @GetMapping("/me")
    public AuthResponse me() {
        User user = authService.getCurrentUser();
        return new AuthResponse("Sesiune activă", mapper.toAuthUserDto(user));
    }

    @PostMapping("/logout")
    public AuthResponse logout(HttpServletRequest httpRequest) {
        authService.logout();
        HttpSession session = httpRequest.getSession(false);
        if (session != null) {
            session.invalidate();
        }
        return new AuthResponse("Deconectat", null);
    }
}
