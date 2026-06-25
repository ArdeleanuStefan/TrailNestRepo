package com.trailnest.controller;

import com.trailnest.entity.Region;
import com.trailnest.service.RegionService;
import jakarta.validation.Valid;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
@RequestMapping("/admin/regions")
public class RegionController {

    private final RegionService regionService;

    public RegionController(RegionService regionService) {
        this.regionService = regionService;
    }

    @GetMapping
    public String list(Model model) {
        model.addAttribute("regions", regionService.findAll());
        return "regions/list";
    }

    @GetMapping("/new")
    public String createForm(Model model) {
        model.addAttribute("region", new Region());
        return "regions/form";
    }

    @PostMapping
    public String create(@Valid @ModelAttribute("region") Region region,
                         BindingResult bindingResult,
                         RedirectAttributes redirectAttributes) {
        if (bindingResult.hasErrors()) {
            return "regions/form";
        }
        regionService.create(region);
        redirectAttributes.addFlashAttribute("successMessage", "Regiune creată.");
        return "redirect:/admin/regions";
    }

    @GetMapping("/{id}/edit")
    public String editForm(@PathVariable Long id, Model model) {
        model.addAttribute("region", regionService.findById(id));
        return "regions/form";
    }

    @PostMapping("/{id}")
    public String update(@PathVariable Long id,
                         @Valid @ModelAttribute("region") Region region,
                         BindingResult bindingResult,
                         RedirectAttributes redirectAttributes) {
        if (bindingResult.hasErrors()) {
            return "regions/form";
        }
        regionService.update(id, region);
        redirectAttributes.addFlashAttribute("successMessage", "Regiune actualizată.");
        return "redirect:/admin/regions";
    }

    @PostMapping("/{id}/delete")
    public String delete(@PathVariable Long id, RedirectAttributes redirectAttributes) {
        regionService.delete(id);
        redirectAttributes.addFlashAttribute("successMessage", "Regiune ștearsă.");
        return "redirect:/admin/regions";
    }
}
