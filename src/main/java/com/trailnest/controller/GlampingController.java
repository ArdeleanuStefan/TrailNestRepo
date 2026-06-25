package com.trailnest.controller;

import com.trailnest.entity.Glamping;
import com.trailnest.service.GlampingService;
import com.trailnest.service.RegionService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
@RequestMapping("/admin/glampings")
public class GlampingController {

    private final GlampingService glampingService;
    private final RegionService regionService;

    public GlampingController(GlampingService glampingService, RegionService regionService) {
        this.glampingService = glampingService;
        this.regionService = regionService;
    }

    @GetMapping
    public String list(@RequestParam(defaultValue = "0") int page,
                       @RequestParam(defaultValue = "10") int size,
                       @RequestParam(defaultValue = "name") String sortBy,
                       @RequestParam(defaultValue = "asc") String direction,
                       @RequestParam(required = false) Long regionId,
                       Model model) {
        Page<Glamping> glampings = regionId != null
                ? glampingService.findByRegion(regionId, page, size, sortBy, direction)
                : glampingService.findAll(page, size, sortBy, direction);
        model.addAttribute("glampings", glampings);
        model.addAttribute("regions", regionService.findAll());
        model.addAttribute("page", page);
        model.addAttribute("size", size);
        model.addAttribute("sortBy", sortBy);
        model.addAttribute("direction", direction);
        model.addAttribute("regionId", regionId);
        model.addAttribute("baseUrl", "/admin/glampings");
        return "glampings/list";
    }

    @GetMapping("/new")
    public String createForm(Model model) {
        prepareForm(model, new Glamping());
        return "glampings/form";
    }

    @PostMapping
    public String create(@Valid @ModelAttribute("glamping") Glamping glamping,
                         BindingResult bindingResult,
                         @RequestParam Long regionId,
                         Model model,
                         RedirectAttributes redirectAttributes) {
        if (bindingResult.hasErrors()) {
            prepareForm(model, glamping);
            return "glampings/form";
        }
        glampingService.create(glamping, regionId);
        redirectAttributes.addFlashAttribute("successMessage", "Glamping creat.");
        return "redirect:/admin/glampings";
    }

    @GetMapping("/{id}")
    public String detail(@PathVariable Long id, Model model) {
        model.addAttribute("glamping", glampingService.findById(id));
        return "glampings/detail";
    }

    @GetMapping("/{id}/edit")
    public String editForm(@PathVariable Long id, Model model) {
        prepareForm(model, glampingService.findById(id));
        return "glampings/form";
    }

    @PostMapping("/{id}")
    public String update(@PathVariable Long id,
                         @Valid @ModelAttribute("glamping") Glamping glamping,
                         BindingResult bindingResult,
                         @RequestParam Long regionId,
                         Model model,
                         RedirectAttributes redirectAttributes) {
        if (bindingResult.hasErrors()) {
            prepareForm(model, glamping);
            return "glampings/form";
        }
        glampingService.update(id, glamping, regionId);
        redirectAttributes.addFlashAttribute("successMessage", "Glamping actualizat.");
        return "redirect:/admin/glampings/" + id;
    }

    @PostMapping("/{id}/delete")
    public String delete(@PathVariable Long id, RedirectAttributes redirectAttributes) {
        glampingService.delete(id);
        redirectAttributes.addFlashAttribute("successMessage", "Glamping șters.");
        return "redirect:/admin/glampings";
    }

    private void prepareForm(Model model, Glamping glamping) {
        model.addAttribute("glamping", glamping);
        model.addAttribute("regions", regionService.findAll());
    }
}
