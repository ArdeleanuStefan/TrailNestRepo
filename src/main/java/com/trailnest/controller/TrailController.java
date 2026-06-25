package com.trailnest.controller;

import com.trailnest.entity.Difficulty;
import com.trailnest.entity.Trail;
import com.trailnest.service.CategoryService;
import com.trailnest.service.RegionService;
import com.trailnest.service.TrailService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.util.HashSet;
import java.util.Set;

@Controller
@RequestMapping("/admin/trails")
public class TrailController {

    private final TrailService trailService;
    private final RegionService regionService;
    private final CategoryService categoryService;

    public TrailController(TrailService trailService,
                           RegionService regionService,
                           CategoryService categoryService) {
        this.trailService = trailService;
        this.regionService = regionService;
        this.categoryService = categoryService;
    }

    @GetMapping
    public String list(@RequestParam(defaultValue = "0") int page,
                       @RequestParam(defaultValue = "10") int size,
                       @RequestParam(defaultValue = "name") String sortBy,
                       @RequestParam(defaultValue = "asc") String direction,
                       @RequestParam(required = false) Difficulty difficulty,
                       @RequestParam(required = false) Long regionId,
                       Model model) {
        Page<Trail> trails;
        if (difficulty != null) {
            trails = trailService.findByDifficulty(difficulty, page, size, sortBy, direction);
        } else if (regionId != null) {
            trails = trailService.findByRegion(regionId, page, size, sortBy, direction);
        } else {
            trails = trailService.findAll(page, size, sortBy, direction);
        }
        model.addAttribute("trails", trails);
        model.addAttribute("regions", regionService.findAll());
        model.addAttribute("difficulties", Difficulty.values());
        model.addAttribute("page", page);
        model.addAttribute("size", size);
        model.addAttribute("sortBy", sortBy);
        model.addAttribute("direction", direction);
        model.addAttribute("difficulty", difficulty);
        model.addAttribute("regionId", regionId);
        model.addAttribute("baseUrl", "/admin/trails");
        return "trails/list";
    }

    @GetMapping("/new")
    public String createForm(Model model) {
        prepareForm(model, new Trail());
        return "trails/form";
    }

    @PostMapping
    public String create(@Valid @ModelAttribute("trail") Trail trail,
                         BindingResult bindingResult,
                         @RequestParam Long regionId,
                         @RequestParam(required = false) Set<Long> categoryIds,
                         Model model,
                         RedirectAttributes redirectAttributes) {
        if (bindingResult.hasErrors()) {
            prepareForm(model, trail);
            return "trails/form";
        }
        trailService.create(trail, regionId, categoryIds != null ? categoryIds : new HashSet<>());
        redirectAttributes.addFlashAttribute("successMessage", "Traseu creat.");
        return "redirect:/admin/trails";
    }

    @GetMapping("/{id}")
    public String detail(@PathVariable Long id, Model model) {
        model.addAttribute("trail", trailService.findById(id));
        return "trails/detail";
    }

    @GetMapping("/{id}/edit")
    public String editForm(@PathVariable Long id, Model model) {
        prepareForm(model, trailService.findById(id));
        return "trails/form";
    }

    @PostMapping("/{id}")
    public String update(@PathVariable Long id,
                         @Valid @ModelAttribute("trail") Trail trail,
                         BindingResult bindingResult,
                         @RequestParam Long regionId,
                         @RequestParam(required = false) Set<Long> categoryIds,
                         Model model,
                         RedirectAttributes redirectAttributes) {
        if (bindingResult.hasErrors()) {
            prepareForm(model, trail);
            return "trails/form";
        }
        trailService.update(id, trail, regionId, categoryIds != null ? categoryIds : new HashSet<>());
        redirectAttributes.addFlashAttribute("successMessage", "Traseu actualizat.");
        return "redirect:/admin/trails/" + id;
    }

    @PostMapping("/{id}/delete")
    public String delete(@PathVariable Long id, RedirectAttributes redirectAttributes) {
        trailService.delete(id);
        redirectAttributes.addFlashAttribute("successMessage", "Traseu șters.");
        return "redirect:/admin/trails";
    }

    private void prepareForm(Model model, Trail trail) {
        model.addAttribute("trail", trail);
        model.addAttribute("regions", regionService.findAll());
        model.addAttribute("categories", categoryService.findAll());
        model.addAttribute("difficulties", Difficulty.values());
    }
}
