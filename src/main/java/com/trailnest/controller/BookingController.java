package com.trailnest.controller;

import com.trailnest.entity.Booking;
import com.trailnest.entity.BookingStatus;
import com.trailnest.service.BookingService;
import com.trailnest.service.GlampingService;
import com.trailnest.service.UserService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
@RequestMapping("/admin/bookings")
public class BookingController {

    private final BookingService bookingService;
    private final UserService userService;
    private final GlampingService glampingService;

    public BookingController(BookingService bookingService,
                             UserService userService,
                             GlampingService glampingService) {
        this.bookingService = bookingService;
        this.userService = userService;
        this.glampingService = glampingService;
    }

    @GetMapping
    public String list(@RequestParam(defaultValue = "0") int page,
                       @RequestParam(defaultValue = "10") int size,
                       @RequestParam(defaultValue = "checkIn") String sortBy,
                       @RequestParam(defaultValue = "desc") String direction,
                       Model model) {
        Page<Booking> bookings = bookingService.findAll(page, size, sortBy, direction);
        model.addAttribute("bookings", bookings);
        model.addAttribute("page", page);
        model.addAttribute("size", size);
        model.addAttribute("sortBy", sortBy);
        model.addAttribute("direction", direction);
        model.addAttribute("baseUrl", "/admin/bookings");
        return "bookings/list";
    }

    @GetMapping("/new")
    public String createForm(Model model) {
        prepareForm(model, new Booking());
        return "bookings/form";
    }

    @PostMapping
    public String create(@Valid @ModelAttribute("booking") Booking booking,
                         BindingResult bindingResult,
                         @RequestParam Long userId,
                         @RequestParam Long glampingId,
                         Model model,
                         RedirectAttributes redirectAttributes) {
        if (bindingResult.hasErrors()) {
            prepareForm(model, booking);
            return "bookings/form";
        }
        bookingService.create(booking, userId, glampingId);
        redirectAttributes.addFlashAttribute("successMessage", "Rezervare creată.");
        return "redirect:/admin/bookings";
    }

    @GetMapping("/{id}/edit")
    public String editForm(@PathVariable Long id, Model model) {
        prepareForm(model, bookingService.findById(id));
        return "bookings/form";
    }

    @PostMapping("/{id}")
    public String update(@PathVariable Long id,
                         @Valid @ModelAttribute("booking") Booking booking,
                         BindingResult bindingResult,
                         Model model,
                         RedirectAttributes redirectAttributes) {
        if (bindingResult.hasErrors()) {
            prepareForm(model, booking);
            return "bookings/form";
        }
        bookingService.update(id, booking);
        redirectAttributes.addFlashAttribute("successMessage", "Rezervare actualizată.");
        return "redirect:/admin/bookings";
    }

    @PostMapping("/{id}/delete")
    public String delete(@PathVariable Long id, RedirectAttributes redirectAttributes) {
        bookingService.delete(id);
        redirectAttributes.addFlashAttribute("successMessage", "Rezervare ștearsă.");
        return "redirect:/admin/bookings";
    }

    private void prepareForm(Model model, Booking booking) {
        if (booking.getStatus() == null) {
            booking.setStatus(BookingStatus.PENDING);
        }
        model.addAttribute("booking", booking);
        model.addAttribute("users", userService.findAll());
        model.addAttribute("glampings", glampingService.findAll(0, 100, "name", "asc").getContent());
        model.addAttribute("statuses", BookingStatus.values());
    }
}
