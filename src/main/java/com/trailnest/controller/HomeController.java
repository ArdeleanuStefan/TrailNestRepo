package com.trailnest.controller;

import com.trailnest.service.*;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {

    private final TrailService trailService;
    private final GlampingService glampingService;
    private final ReviewService reviewService;
    private final BookingService bookingService;
    private final UserService userService;

    public HomeController(TrailService trailService,
                          GlampingService glampingService,
                          ReviewService reviewService,
                          BookingService bookingService,
                          UserService userService) {
        this.trailService = trailService;
        this.glampingService = glampingService;
        this.reviewService = reviewService;
        this.bookingService = bookingService;
        this.userService = userService;
    }

    @GetMapping("/admin")
    public String home(Model model) {
        model.addAttribute("trails", trailService.findAll(0, 6, "name", "asc").getContent());
        model.addAttribute("glampings", glampingService.findAll(0, 4, "name", "asc").getContent());
        model.addAttribute("reviews", reviewService.findAll(0, 5, "reviewDate", "desc").getContent());
        model.addAttribute("trailCount", trailService.findAll(0, 1, "name", "asc").getTotalElements());
        model.addAttribute("glampingCount", glampingService.findAll(0, 1, "name", "asc").getTotalElements());
        model.addAttribute("reviewCount", reviewService.findAll(0, 1, "reviewDate", "desc").getTotalElements());
        model.addAttribute("bookingCount", bookingService.findAll(0, 1, "checkIn", "desc").getTotalElements());
        model.addAttribute("userCount", userService.findAll().size());
        return "admin/dashboard";
    }
}
