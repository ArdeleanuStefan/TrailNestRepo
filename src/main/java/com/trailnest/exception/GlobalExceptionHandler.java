package com.trailnest.exception;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.ui.Model;
import org.springframework.validation.BindException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;
import org.springframework.web.servlet.resource.NoResourceFoundException;

@ControllerAdvice
public class GlobalExceptionHandler {

    private static final Logger log = LoggerFactory.getLogger(GlobalExceptionHandler.class);

    @ExceptionHandler(ResourceNotFoundException.class)
    public String handleNotFound(ResourceNotFoundException ex, RedirectAttributes redirectAttributes) {
        log.warn("Resursă negăsită: {}", ex.getMessage());
        redirectAttributes.addFlashAttribute("errorMessage", ex.getMessage());
        return "redirect:/admin";
    }

    @ExceptionHandler({DuplicateResourceException.class, BusinessValidationException.class})
    public String handleBusiness(RuntimeException ex, RedirectAttributes redirectAttributes) {
        log.warn("Eroare business: {}", ex.getMessage());
        redirectAttributes.addFlashAttribute("errorMessage", ex.getMessage());
        return "redirect:/admin";
    }

    @ExceptionHandler({MethodArgumentNotValidException.class, BindException.class})
    public String handleValidation(Exception ex, RedirectAttributes redirectAttributes) {
        log.warn("Eroare validare: {}", ex.getMessage());
        redirectAttributes.addFlashAttribute("errorMessage", "Datele introduse nu sunt valide.");
        return "redirect:/admin";
    }

    @ExceptionHandler(AccessDeniedException.class)
    public String handleAccessDenied(AccessDeniedException ex, Model model) {
        log.warn("Acces interzis: {}", ex.getMessage());
        model.addAttribute("message", "Nu aveți permisiunea de a accesa această resursă. Folosiți cont de admin.");
        return "error/403";
    }

    @ExceptionHandler(NoResourceFoundException.class)
    public String handleStaticNotFound(NoResourceFoundException ex, Model model) {
        log.debug("Resursă statică negăsită: {}", ex.getMessage());
        model.addAttribute("code", 404);
        model.addAttribute("message", "Pagina solicitată nu a fost găsită.");
        return "error/404";
    }

    @ExceptionHandler(Exception.class)
    public String handleGeneric(Exception ex, Model model) {
        log.error("Eroare neașteptată", ex);
        model.addAttribute("message", "A apărut o eroare internă. Încercați din nou.");
        return "error/500";
    }
}
