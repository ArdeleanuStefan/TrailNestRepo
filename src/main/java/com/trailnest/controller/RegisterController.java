package com.trailnest.controller;

import com.trailnest.entity.Role;
import com.trailnest.entity.User;
import com.trailnest.service.UserService;
import jakarta.validation.Valid;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.util.Set;

@Controller
public class RegisterController {

    private final UserService userService;

    public RegisterController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/admin/register")
    public String registerForm(Model model) {
        model.addAttribute("user", new User());
        return "auth/register";
    }

    @PostMapping("/admin/register")
    public String register(@Valid @ModelAttribute("user") User user,
                           BindingResult bindingResult,
                           @RequestParam String rawPassword,
                           @RequestParam String confirmPassword,
                           RedirectAttributes redirectAttributes) {
        if (!rawPassword.equals(confirmPassword)) {
            bindingResult.rejectValue("password", "match", "Parolele nu coincid");
        }
        if (bindingResult.hasErrors()) {
            return "auth/register";
        }
        user.setRoles(Set.of(Role.USER));
        userService.create(user, rawPassword);
        redirectAttributes.addFlashAttribute("successMessage", "Cont creat. Autentificați-vă.");
        return "redirect:/admin/login";
    }
}
