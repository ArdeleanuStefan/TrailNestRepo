package com.trailnest.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class SpaController {

    @GetMapping({
            "/",
            "/map",
            "/favorites",
            "/profile",
            "/login",
            "/register",
            "/glamping",
            "/glamping/**",
            "/trails/**"
    })
    public String forwardToReact() {
        return "forward:/index.html";
    }
}
