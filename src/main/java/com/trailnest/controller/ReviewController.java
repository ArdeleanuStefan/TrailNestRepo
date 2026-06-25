package com.trailnest.controller;

import com.trailnest.entity.Review;
import com.trailnest.service.ReviewService;
import com.trailnest.service.TrailService;
import com.trailnest.service.UserService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.time.LocalDate;

@Controller
@RequestMapping("/admin/reviews")
public class ReviewController {

    private final ReviewService reviewService;
    private final UserService userService;
    private final TrailService trailService;

    public ReviewController(ReviewService reviewService,
                            UserService userService,
                            TrailService trailService) {
        this.reviewService = reviewService;
        this.userService = userService;
        this.trailService = trailService;
    }

    @GetMapping
    public String list(@RequestParam(defaultValue = "0") int page,
                       @RequestParam(defaultValue = "10") int size,
                       @RequestParam(defaultValue = "reviewDate") String sortBy,
                       @RequestParam(defaultValue = "desc") String direction,
                       Model model) {
        Page<Review> reviews = reviewService.findAll(page, size, sortBy, direction);
        model.addAttribute("reviews", reviews);
        model.addAttribute("page", page);
        model.addAttribute("size", size);
        model.addAttribute("sortBy", sortBy);
        model.addAttribute("direction", direction);
        model.addAttribute("baseUrl", "/admin/reviews");
        return "reviews/list";
    }

    @GetMapping("/new")
    public String createForm(Model model) {
        prepareForm(model, new Review());
        return "reviews/form";
    }

    @PostMapping
    public String create(@Valid @ModelAttribute("review") Review review,
                         BindingResult bindingResult,
                         @RequestParam Long userId,
                         @RequestParam Long trailId,
                         Model model,
                         RedirectAttributes redirectAttributes) {
        if (bindingResult.hasErrors()) {
            prepareForm(model, review);
            return "reviews/form";
        }
        reviewService.create(review, userId, trailId);
        redirectAttributes.addFlashAttribute("successMessage", "Recenzie adăugată.");
        return "redirect:/admin/reviews";
    }

    @GetMapping("/{id}/edit")
    public String editForm(@PathVariable Long id, Model model) {
        prepareForm(model, reviewService.findById(id));
        return "reviews/form";
    }

    @PostMapping("/{id}")
    public String update(@PathVariable Long id,
                         @Valid @ModelAttribute("review") Review review,
                         BindingResult bindingResult,
                         Model model,
                         RedirectAttributes redirectAttributes) {
        if (bindingResult.hasErrors()) {
            prepareForm(model, review);
            return "reviews/form";
        }
        reviewService.update(id, review);
        redirectAttributes.addFlashAttribute("successMessage", "Recenzie actualizată.");
        return "redirect:/admin/reviews";
    }

    @PostMapping("/{id}/delete")
    public String delete(@PathVariable Long id, RedirectAttributes redirectAttributes) {
        reviewService.delete(id);
        redirectAttributes.addFlashAttribute("successMessage", "Recenzie ștearsă.");
        return "redirect:/admin/reviews";
    }

    private void prepareForm(Model model, Review review) {
        if (review.getReviewDate() == null) {
            review.setReviewDate(LocalDate.now());
        }
        model.addAttribute("review", review);
        model.addAttribute("users", userService.findAll());
        model.addAttribute("trails", trailService.findAll(0, 100, "name", "asc").getContent());
    }
}
