package com.trailnest.controller;

import org.springframework.boot.web.servlet.error.ErrorController;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.RequestMapping;

import jakarta.servlet.RequestDispatcher;
import jakarta.servlet.http.HttpServletRequest;

@Controller
public class CustomErrorController implements ErrorController {

    @RequestMapping("/error")
    public String handleError(HttpServletRequest request, Model model) {
        Object status = request.getAttribute(RequestDispatcher.ERROR_STATUS_CODE);
        if (status != null) {
            int statusCode = Integer.parseInt(status.toString());
            if (statusCode == HttpStatus.NOT_FOUND.value()) {
                model.addAttribute("code", 404);
                model.addAttribute("message", "Pagina solicitată nu a fost găsită.");
                return "error/404";
            }
            if (statusCode == HttpStatus.FORBIDDEN.value()) {
                model.addAttribute("code", 403);
                model.addAttribute("message", "Nu aveți permisiunea de a accesa această resursă.");
                return "error/403";
            }
        }
        model.addAttribute("message", "A apărut o eroare neașteptată.");
        return "error/500";
    }
}
